import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { act, render, waitFor } from '@testing-library/react';
import React from 'react';
import { useDeviceStream } from '@/hooks/useDeviceStream';
import { closeSessionPrompt, getSessionPromptOpen, SESSION_ERRORS } from '@sjolystinnovation/app-kit/session';
import { auth, makeSession, resetTestMocks, setSession } from '@sjolystinnovation/app-kit/testing';
import { AxiosError, AxiosHeaders } from 'axios';

const handlers = new Map<string, (payload: unknown) => void>();
let closeHandler: ((error?: Error) => void) | undefined;
let reconnectedHandler: ((connectionId?: string) => void) | undefined;

const mockConnection = {
    on: vi.fn((event: string, fn: (payload: unknown) => void) => {
        handlers.set(event, fn);
    }),
    start: vi.fn(() => Promise.resolve()),
    stop: vi.fn(() => Promise.resolve()),
    onclose: vi.fn((fn: (error?: Error) => void) => {
        closeHandler = fn;
    }),
    onreconnected: vi.fn((fn: (connectionId?: string) => void) => {
        reconnectedHandler = fn;
    }),
};

const builderInstance = {
    withUrl: vi.fn().mockReturnThis(),
    withAutomaticReconnect: vi.fn().mockReturnThis(),
    configureLogging: vi.fn().mockReturnThis(),
    build: vi.fn(() => mockConnection),
};

const { HttpError } = vi.hoisted(() => ({
    HttpError: class HttpError extends Error {
        constructor(message: string, public statusCode: number) { super(message); }
    },
}));

vi.mock('@microsoft/signalr', () => ({
    HubConnectionBuilder: function () {
        return builderInstance;
    },
    HttpError,
    LogLevel: { Warning: 3 },
}));

const { getTicket } = vi.hoisted(() => ({ getTicket: vi.fn() }));
vi.mock('@/services/deviceHubService', () => ({ default: { getTicket } }));

/** An axios failure with the given status, like the API client rejects with. */
function apiFailure(status: number): AxiosError {
    const config = { headers: new AxiosHeaders() };
    return new AxiosError('failed', String(status), config, undefined, { status, statusText: '', data: {}, headers: {}, config });
}

vi.mock('next-auth/react', async () => (await import('@sjolystinnovation/app-kit/testing')).nextAuthMock());

const flush = () => act(() => vi.advanceTimersByTimeAsync(0));
const wait = (ms: number) => act(() => vi.advanceTimersByTimeAsync(ms));
function setVisibility(state: DocumentVisibilityState) {
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
}

interface ProbeProps {
    onSwitch?: (e: unknown) => void;
    onSensor?: (e: unknown) => void;
    onReconnected?: () => void;
}
const Probe: React.FC<ProbeProps> = ({ onSwitch, onSensor, onReconnected }) => {
    useDeviceStream({ onSwitch, onSensor, onReconnected });
    return null;
};

describe('useDeviceStream', () => {
    beforeEach(() => {
        resetTestMocks();
        auth.getSession.mockResolvedValue({ accessToken: 'test-token' });
        getTicket.mockReset();
        getTicket.mockResolvedValueOnce('ticket-1').mockResolvedValueOnce('ticket-2');
        handlers.clear();
        closeHandler = undefined;
        reconnectedHandler = undefined;
        mockConnection.on.mockClear();
        mockConnection.start.mockClear();
        mockConnection.stop.mockClear();
        builderInstance.withUrl.mockClear();
        process.env.NEXT_PUBLIC_API_URL = 'https://api.test';
    });

    afterEach(() => {
        delete process.env.NEXT_PUBLIC_API_URL;
    });

    it('subscribes to switch and sensor events', async () => {
        render(<Probe onSwitch={() => { }} onSensor={() => { }} />);
        await waitFor(() => expect(mockConnection.start).toHaveBeenCalled());
        expect(mockConnection.on).toHaveBeenCalledWith('switch', expect.any(Function));
        expect(mockConnection.on).toHaveBeenCalledWith('sensor', expect.any(Function));
    });

    it('forwards switch payloads to onSwitch', async () => {
        const onSwitch = vi.fn();
        render(<Probe onSwitch={onSwitch} />);
        await waitFor(() => expect(handlers.has('switch')).toBe(true));

        const payload = { id: 1, switchId: 42, value: 'ON', timestamp: 'now' };
        handlers.get('switch')!(payload);

        expect(onSwitch).toHaveBeenCalledWith(payload);
    });

    it('forwards sensor payloads to onSensor', async () => {
        const onSensor = vi.fn();
        render(<Probe onSensor={onSensor} />);
        await waitFor(() => expect(handlers.has('sensor')).toBe(true));

        const payload = { id: 7, sensorId: 12, value: '23.4', timestamp: 'now' };
        handlers.get('sensor')!(payload);

        expect(onSensor).toHaveBeenCalledWith(payload);
    });

    it('builds the hub url from NEXT_PUBLIC_API_URL', async () => {
        render(<Probe onSwitch={() => { }} />);
        await waitFor(() => expect(builderInstance.withUrl).toHaveBeenCalled());
        expect(builderInstance.withUrl).toHaveBeenCalledWith(
            'https://api.test/hubs/devices',
            expect.objectContaining({ accessTokenFactory: expect.any(Function) }),
        );
    });

    it('strips trailing /api when building hub url', async () => {
        process.env.NEXT_PUBLIC_API_URL = 'https://api.test/api';
        render(<Probe onSwitch={() => { }} />);
        await waitFor(() => expect(builderInstance.withUrl).toHaveBeenCalled());
        expect(builderInstance.withUrl).toHaveBeenCalledWith(
            'https://api.test/hubs/devices',
            expect.objectContaining({ accessTokenFactory: expect.any(Function) }),
        );
    });

    describe('when the session ends', () => {
        const session = auth.getSession;
        const tokenFactory = async () => {
            await waitFor(() => expect(builderInstance.withUrl).toHaveBeenCalled());
            const options = builderInstance.withUrl.mock.calls.at(-1)![1] as { accessTokenFactory: () => Promise<string> };
            return options.accessTokenFactory;
        };

        beforeEach(() => closeSessionPrompt());
        afterEach(() => {
            mockConnection.start.mockReset();
            mockConnection.start.mockResolvedValue(undefined);
            vi.restoreAllMocks();
        });

        it('hands out a hub ticket, not the session token, while the session is healthy', async () => {
            render(<Probe onSwitch={() => { }} />);

            expect(await (await tokenFactory())()).toBe('ticket-1');
            expect(getTicket).toHaveBeenCalledTimes(1);
            expect(getSessionPromptOpen()).toBe(false);
        });

        it('asks for a fresh ticket every time, so a reconnect never reuses one', async () => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();

            expect(await factory()).toBe('ticket-1');
            expect(await factory()).toBe('ticket-2');
            expect(getTicket).toHaveBeenCalledTimes(2);
        });

        it.each(Object.values(SESSION_ERRORS))('opens the prompt instead of connecting after %s', async (error) => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();
            session.mockResolvedValue({ accessToken: 'stale', error } as never);

            await expect(factory()).rejects.toThrow();
            expect(getTicket).not.toHaveBeenCalled();
            expect(getSessionPromptOpen()).toBe(true);
        });

        it('opens the prompt when the server says there is no session', async () => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();
            session.mockResolvedValue(null as never);
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 200 }));

            await expect(factory()).rejects.toThrow();
            expect(getTicket).not.toHaveBeenCalled();
            expect(getSessionPromptOpen()).toBe(true);
        });

        it('keeps the prompt closed when the session cannot be read, such as right after a phone wakes', async () => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();
            session.mockResolvedValue(null as never);
            vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));

            await expect(factory()).rejects.toThrow();
            expect(getTicket).not.toHaveBeenCalled();
            expect(getSessionPromptOpen()).toBe(false);
        });

        it('keeps the prompt closed when the server still has the session', async () => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();
            session.mockResolvedValue(null as never);
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(JSON.stringify({ user: { id: 'u1' } }), { status: 200 }));

            await expect(factory()).rejects.toThrow();
            expect(getSessionPromptOpen()).toBe(false);
        });

        it('keeps the prompt closed after a 401 when the session cannot be read', async () => {
            session.mockResolvedValue(null as never);
            const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'));
            mockConnection.start.mockRejectedValue(new HttpError('Unauthorized', 401));

            render(<Probe onSwitch={() => { }} />);

            await waitFor(() => expect(fetchSpy).toHaveBeenCalled());
            await new Promise((r) => setTimeout(r, 20));
            expect(getSessionPromptOpen()).toBe(false);
        });

        it('opens the prompt when the ticket request answers 401', async () => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();
            getTicket.mockReset();
            getTicket.mockRejectedValue(apiFailure(401));

            await expect(factory()).rejects.toThrow();
            expect(getSessionPromptOpen()).toBe(true);
        });

        it('keeps the prompt closed when the ticket request fails for another reason', async () => {
            render(<Probe onSwitch={() => { }} />);
            const factory = await tokenFactory();
            getTicket.mockReset();
            getTicket.mockRejectedValue(apiFailure(500));

            await expect(factory()).rejects.toThrow();
            expect(getSessionPromptOpen()).toBe(false);
        });

        it('opens the prompt when the hub refuses the connection with a 401 and the session has ended', async () => {
            session.mockResolvedValue({ accessToken: 'stale', error: SESSION_ERRORS.refreshRejected } as never);
            mockConnection.start.mockRejectedValue(new HttpError('Unauthorized', 401));

            render(<Probe onSwitch={() => { }} />);

            await waitFor(() => expect(getSessionPromptOpen()).toBe(true));
            expect(session).toHaveBeenCalledWith({ broadcast: false });
        });

        it('keeps the prompt closed after a 401 while the session is still healthy', async () => {
            mockConnection.start.mockRejectedValue(new HttpError('Unauthorized', 401));

            render(<Probe onSwitch={() => { }} />);

            await waitFor(() => expect(session).toHaveBeenCalledWith({ broadcast: false }));
            expect(getSessionPromptOpen()).toBe(false);
        });

        it('leaves other connection failures alone', async () => {
            mockConnection.start.mockRejectedValue(new HttpError('Server error', 500));

            render(<Probe onSwitch={() => { }} />);

            await waitFor(() => expect(mockConnection.start).toHaveBeenCalled());
            await new Promise((r) => setTimeout(r, 20));
            expect(session).not.toHaveBeenCalledWith({ broadcast: false });
            expect(getSessionPromptOpen()).toBe(false);
        });
    });

    describe('after the connection is lost for good', () => {
        beforeEach(() => {
            vi.useFakeTimers();
            setVisibility('visible');
        });
        afterEach(() => {
            vi.useRealTimers();
            vi.restoreAllMocks();
            setVisibility('visible');
            mockConnection.start.mockReset();
            mockConnection.start.mockResolvedValue(undefined);
        });

        it('connects again at once when the browser comes back online after a failed start', async () => {
            mockConnection.start.mockRejectedValueOnce(new HttpError('Server error', 500));
            render(<Probe onSwitch={() => { }} />);
            await flush();
            expect(mockConnection.start).toHaveBeenCalledTimes(1);

            window.dispatchEvent(new Event('online'));
            await flush();

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('connects again at once when the page becomes visible after automatic reconnect gave up', async () => {
            render(<Probe onSwitch={() => { }} />);
            await flush();

            closeHandler!(new Error('Connection lost'));
            document.dispatchEvent(new Event('visibilitychange'));
            await flush();

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('connects again when the page becomes visible while the browser wrongly reports offline', async () => {
            vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
            render(<Probe onSwitch={() => { }} />);
            await flush();

            closeHandler!(new Error('Connection lost'));
            document.dispatchEvent(new Event('visibilitychange'));
            await flush();

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('waits for one signal only, so two events do not start twice', async () => {
            render(<Probe onSwitch={() => { }} />);
            await flush();

            closeHandler!(new Error('Connection lost'));
            window.dispatchEvent(new Event('online'));
            document.dispatchEvent(new Event('visibilitychange'));
            await wait(120_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('connects again at once when the user signs back in on a visible page', async () => {
            setSession(makeSession({ error: SESSION_ERRORS.refreshRejected }));
            mockConnection.start.mockRejectedValueOnce(new HttpError('Unauthorized', 401));
            const view = render(<Probe onSwitch={() => { }} />);
            await flush();
            expect(mockConnection.start).toHaveBeenCalledTimes(1);

            // Signed in again in the prompt. No visibility or network event comes with that.
            setSession(makeSession());
            view.rerender(<Probe onSwitch={() => { }} />);
            await flush();

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('reports a reconnect by SignalR, so missed events can be fetched', async () => {
            const onReconnected = vi.fn();
            render(<Probe onReconnected={onReconnected} />);
            await flush();
            expect(onReconnected).not.toHaveBeenCalled();

            reconnectedHandler!('id-2');

            expect(onReconnected).toHaveBeenCalledTimes(1);
        });

        it('reports a reconnect after the hook started the connection again', async () => {
            const onReconnected = vi.fn();
            render(<Probe onReconnected={onReconnected} />);
            await flush();

            closeHandler!(new Error('Connection lost'));
            window.dispatchEvent(new Event('online'));
            await flush();

            expect(onReconnected).toHaveBeenCalledTimes(1);
        });

        it('does not report the first connect', async () => {
            const onReconnected = vi.fn();
            render(<Probe onReconnected={onReconnected} />);
            await flush();

            expect(onReconnected).not.toHaveBeenCalled();
        });

        it('reports a connect that follows a failed first try, since the page data may be stale', async () => {
            const onReconnected = vi.fn();
            mockConnection.start.mockRejectedValueOnce(new HttpError('Server error', 500));
            render(<Probe onReconnected={onReconnected} />);
            await flush();

            window.dispatchEvent(new Event('online'));
            await flush();

            expect(onReconnected).toHaveBeenCalledTimes(1);
        });

        it('stays closed after unmount', async () => {
            const { unmount } = render(<Probe onSwitch={() => { }} />);
            await flush();
            unmount();

            closeHandler!();
            window.dispatchEvent(new Event('online'));
            await wait(120_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(1);
        });
    });

    describe('retrying on its own', () => {
        /** Starts like SignalR does, by asking the token factory for a ticket first. */
        const startWithTicket = async () => {
            const options = builderInstance.withUrl.mock.calls.at(-1)![1] as { accessTokenFactory: () => Promise<string> };
            await options.accessTokenFactory();
        };

        beforeEach(() => {
            vi.useFakeTimers();
            vi.spyOn(Math, 'random').mockReturnValue(0.5);
            setVisibility('visible');
        });
        afterEach(() => {
            vi.useRealTimers();
            vi.restoreAllMocks();
            setVisibility('visible');
            mockConnection.start.mockReset();
            mockConnection.start.mockResolvedValue(undefined);
        });

        it('starts again after a failed start, with a fresh ticket', async () => {
            mockConnection.start
                .mockImplementationOnce(async () => { await startWithTicket(); throw new HttpError('Bad Gateway', 502); })
                .mockImplementationOnce(startWithTicket);
            render(<Probe onSwitch={() => { }} />);
            await flush();
            expect(mockConnection.start).toHaveBeenCalledTimes(1);

            await wait(999);
            expect(mockConnection.start).toHaveBeenCalledTimes(1);
            await wait(1);

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
            expect(getTicket).toHaveBeenCalledTimes(2);
            expect(await getTicket.mock.results[1].value).toBe('ticket-2');
        });

        it('waits longer after each failure, up to every 30 seconds', async () => {
            mockConnection.start.mockRejectedValue(new HttpError('Bad Gateway', 502));
            render(<Probe onSwitch={() => { }} />);
            await flush();

            for (const [delay, starts] of [[1_000, 2], [2_000, 3], [5_000, 4], [10_000, 5], [30_000, 6], [30_000, 7]]) {
                await wait(delay - 1);
                expect(mockConnection.start).toHaveBeenCalledTimes(starts - 1);
                await wait(1);
                expect(mockConnection.start).toHaveBeenCalledTimes(starts);
            }
        });

        it('starts the waits over after a connect succeeds', async () => {
            mockConnection.start
                .mockRejectedValueOnce(new HttpError('Bad Gateway', 502))
                .mockRejectedValueOnce(new HttpError('Bad Gateway', 502));
            render(<Probe onSwitch={() => { }} />);
            await flush();
            await wait(1_000);
            await wait(2_000);
            expect(mockConnection.start).toHaveBeenCalledTimes(3);

            mockConnection.start.mockRejectedValueOnce(new HttpError('Bad Gateway', 502));
            closeHandler!(new Error('Connection lost'));
            await wait(1_000);
            expect(mockConnection.start).toHaveBeenCalledTimes(4);
        });

        it('starts again after automatic reconnect gave up', async () => {
            render(<Probe onSwitch={() => { }} />);
            await flush();

            closeHandler!(new Error('Connection lost'));
            await wait(1_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('does not retry while the page is hidden, and starts once it is shown', async () => {
            mockConnection.start.mockRejectedValueOnce(new HttpError('Bad Gateway', 502));
            render(<Probe onSwitch={() => { }} />);
            await flush();
            setVisibility('hidden');
            document.dispatchEvent(new Event('visibilitychange'));

            await wait(120_000);
            expect(mockConnection.start).toHaveBeenCalledTimes(1);

            setVisibility('visible');
            document.dispatchEvent(new Event('visibilitychange'));
            await flush();
            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('does not retry while the browser is offline', async () => {
            vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false);
            mockConnection.start.mockRejectedValueOnce(new HttpError('Bad Gateway', 502));
            render(<Probe onSwitch={() => { }} />);
            await flush();

            await wait(120_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(1);
        });

        it('never runs two connects at once', async () => {
            let finish: () => void = () => { };
            mockConnection.start
                .mockRejectedValueOnce(new HttpError('Bad Gateway', 502))
                .mockImplementationOnce(() => new Promise<void>((resolve) => { finish = resolve; }));
            render(<Probe onSwitch={() => { }} />);
            await flush();

            window.dispatchEvent(new Event('online'));
            await flush();
            expect(mockConnection.start).toHaveBeenCalledTimes(2);

            document.dispatchEvent(new Event('visibilitychange'));
            window.dispatchEvent(new Event('online'));
            await wait(120_000);
            expect(mockConnection.start).toHaveBeenCalledTimes(2);

            await act(async () => finish());
        });

        it.each([
            ['the session is not usable', () => {
                auth.getSession.mockResolvedValue({ accessToken: 'stale', error: SESSION_ERRORS.refreshRejected } as never);
                mockConnection.start.mockImplementation(startWithTicket);
            }],
            ['the ticket request answers 401', () => {
                getTicket.mockReset();
                getTicket.mockRejectedValue(apiFailure(401));
                mockConnection.start.mockImplementation(startWithTicket);
            }],
            ['the hub answers 401 and the session has ended', () => {
                auth.getSession.mockResolvedValue({ accessToken: 'stale', error: SESSION_ERRORS.refreshRejected } as never);
                mockConnection.start.mockRejectedValue(new HttpError('Unauthorized', 401));
            }],
        ])('does not retry on a timer when %s', async (_, arrange) => {
            arrange();
            render(<Probe onSwitch={() => { }} />);
            await flush();

            await wait(120_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(1);
        });

        it('does not retry on a timer when automatic reconnect gave up because the session ended', async () => {
            render(<Probe onSwitch={() => { }} />);
            await flush();
            auth.getSession.mockResolvedValue({ accessToken: 'stale', error: SESSION_ERRORS.refreshRejected } as never);

            await startWithTicket().catch(() => { });
            closeHandler!(new Error('Connection lost'));
            await wait(120_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(1);
        });

        it('still connects on an event after an auth failure', async () => {
            getTicket.mockReset();
            getTicket.mockRejectedValueOnce(apiFailure(401)).mockResolvedValue('ticket-2');
            mockConnection.start.mockImplementation(startWithTicket);
            render(<Probe onSwitch={() => { }} />);
            await flush();

            window.dispatchEvent(new Event('online'));
            await flush();

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('keeps retrying on a timer after a 401 while the session is still healthy', async () => {
            mockConnection.start.mockRejectedValueOnce(new HttpError('Unauthorized', 401));
            render(<Probe onSwitch={() => { }} />);
            await flush();

            await wait(1_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it.each([[0, 800], [1, 1_200]])('keeps the jittered wait within range when the random draw is %s', async (draw, delay) => {
            vi.spyOn(Math, 'random').mockReturnValue(draw);
            mockConnection.start.mockRejectedValueOnce(new HttpError('Bad Gateway', 502));
            render(<Probe onSwitch={() => { }} />);
            await flush();

            await wait(delay - 1);
            expect(mockConnection.start).toHaveBeenCalledTimes(1);
            await wait(1);
            expect(mockConnection.start).toHaveBeenCalledTimes(2);
        });

        it('stops the retry timer on unmount', async () => {
            mockConnection.start.mockRejectedValueOnce(new HttpError('Bad Gateway', 502));
            const { unmount } = render(<Probe onSwitch={() => { }} />);
            await flush();

            unmount();
            expect(vi.getTimerCount()).toBe(0);
            await wait(120_000);

            expect(mockConnection.start).toHaveBeenCalledTimes(1);
        });
    });

    it('stops the connection on unmount', async () => {
        const { unmount } = render(<Probe onSwitch={() => { }} />);
        await waitFor(() => expect(mockConnection.start).toHaveBeenCalled());
        unmount();
        expect(mockConnection.stop).toHaveBeenCalled();
    });
});
