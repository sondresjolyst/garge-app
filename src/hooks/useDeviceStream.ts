'use client';

import { useEffect, useRef } from 'react';
import { HttpError, HubConnection, HubConnectionBuilder, LogLevel } from '@microsoft/signalr';
import { getSession, useSession } from 'next-auth/react';
import { isTerminalSessionError, openSessionPrompt, sessionGone } from '@sjolystinnovation/app-kit/session';
import { isAxiosError } from 'axios';
import DeviceHubService from '@/services/deviceHubService';

export interface SwitchEvent {
    id: number;
    switchId: number;
    value: string;
    timestamp: string;
}

export interface SensorEvent {
    id: number;
    sensorId: number;
    value: string;
    timestamp: string;
}

export interface DeviceCreatedEvent {
    kind: 'switch' | 'sensor';
    id: number;
}

/**
 * Opens the sign-in again prompt when the session has ended, the way the API client does after a 401.
 * A missing session counts as ended only when the server confirms it. A failed read does not.
 * Returns whether the session is usable.
 */
async function checkSession(): Promise<boolean> {
    const session = await getSession({ broadcast: false });
    if (session && !isTerminalSessionError(session.error)) return true;
    if (session || await sessionGone()) openSessionPrompt();
    return false;
}

const RETRY_DELAYS_MS = [1_000, 2_000, 5_000, 10_000, 30_000];

interface Handlers {
    onSwitch?: (e: SwitchEvent) => void;
    onSensor?: (e: SensorEvent) => void;
    onDeviceCreated?: (e: DeviceCreatedEvent) => void;
    /** Runs when the connection is back after it was lost or failed. Events sent meanwhile were missed. */
    onReconnected?: () => void;
}

/**
 * Opens a SignalR connection to garge-api's DeviceHub for the current
 * authenticated user and forwards events to the supplied handlers.
 *
 * The dependency array is intentionally `[]`: the connection lifecycle is
 * tied to the component lifetime, not to handler identity. The latest handlers
 * are captured into a ref on every render so consumers need not memoize
 * callbacks. The ref is read inside the connection-event closures.
 */
export function useDeviceStream(handlers: Handlers): void {
    const handlersRef = useRef<Handlers>(handlers);
    // Starts a connection that is waiting to come back. Set while the connection waits.
    const retryRef = useRef<(() => void) | null>(null);

    // Signing in again in the prompt brings no visibility or network event, so a usable session
    // starts a waiting connection too.
    const { data: session, status } = useSession();
    const usable = status === 'authenticated' && !isTerminalSessionError(session?.error);
    useEffect(() => {
        if (usable) retryRef.current?.();
    }, [usable]);

    useEffect(() => {
        // Refresh the ref each effect run so closures see latest handlers
        // without re-creating the SignalR connection.
        handlersRef.current = handlers;

        const apiBase = process.env.NEXT_PUBLIC_API_URL;
        if (!apiBase) return;

        let cancelled = false;
        let connection: HubConnection | null = null;

        // SignalR stops reconnecting after a few tries, such as while a phone sleeps, and a first start
        // can fail while an API deploy is under way. The hook then starts the connection again after a
        // short wait, or on the first sign the device is back.
        let waiting = false;
        let retryTimer: ReturnType<typeof setTimeout> | null = null;
        let retries = 0;
        // Set when the last try failed because the session is not usable. Retrying then only repeats
        // the refusal, so the connection waits for a sign-in or for the device to come back.
        let authFailed = false;
        const stopWaiting = () => {
            waiting = false;
            retryRef.current = null;
            if (retryTimer !== null) clearTimeout(retryTimer);
            retryTimer = null;
            window.removeEventListener('online', tryAgain);
            document.removeEventListener('visibilitychange', tryAgain);
        };
        function tryAgain() {
            if (cancelled || document.visibilityState !== 'visible') return;
            stopWaiting();
            void connect();
        }
        const startWhenBack = (retryLater: boolean) => {
            if (cancelled || waiting) return;
            waiting = true;
            retryRef.current = tryAgain;
            window.addEventListener('online', tryAgain);
            document.addEventListener('visibilitychange', tryAgain);
            if (!retryLater) return;
            const delay = RETRY_DELAYS_MS[Math.min(retries, RETRY_DELAYS_MS.length - 1)];
            retries++;
            // Jitter keeps the open tabs from all reconnecting in the same second after a deploy.
            retryTimer = setTimeout(() => {
                retryTimer = null;
                if (navigator.onLine) tryAgain();
            }, delay * (0.8 + Math.random() * 0.4));
        };

        // Set once a connection failed or was lost, so the next connect reports the gap.
        let missedEvents = false;

        async function connect() {
            if (!connection) return;
            authFailed = false;
            try {
                await connection.start();
                if (cancelled) {
                    await connection.stop();
                    return;
                }
                retries = 0;
                if (missedEvents) {
                    missedEvents = false;
                    handlersRef.current.onReconnected?.();
                }
            } catch (err) {
                // React StrictMode mounts twice in development. The first
                // cleanup aborts the in-flight start(). That abort is expected,
                // so it is suppressed rather than logged.
                if (cancelled) return;
                if (err instanceof HttpError && err.statusCode === 401 && !await checkSession()) {
                    authFailed = true;
                }
                if (process.env.NODE_ENV === 'development') {
                    console.error('useDeviceStream connect failed:', err);
                }
                missedEvents = true;
                startWhenBack(!authFailed);
            }
        }

        (async () => {
            // NEXT_PUBLIC_API_URL is the REST root (e.g. https://host/api).
            // The SignalR hub is mapped at /hubs/devices on the API host,
            // outside the /api segment, so strip a trailing /api before
            // appending the hub path. Trailing slashes are handled either way.
            const hubUrl =
                `${apiBase.replace(/\/?api\/?$/, '').replace(/\/$/, '')}/hubs/devices`;

            connection = new HubConnectionBuilder()
                .withUrl(hubUrl, {
                    // The hub gets a short-lived ticket from garge-api, never the session token. Every
                    // start and reconnect asks for a fresh one, so a session that ended meanwhile brings
                    // up the prompt instead of failing quietly.
                    accessTokenFactory: async () => {
                        authFailed = false;
                        if (!await checkSession()) {
                            authFailed = true;
                            throw new Error('The session is not usable.');
                        }
                        try {
                            return await DeviceHubService.getTicket();
                        } catch (err) {
                            if (isAxiosError(err) && err.response?.status === 401) {
                                authFailed = true;
                                openSessionPrompt();
                            }
                            throw err;
                        }
                    },
                })
                .withAutomaticReconnect()
                // LogLevel.None in development suppresses SignalR's internal
                // log output from StrictMode double-mount aborts and from
                // transport auto-fallback when WebSocket is blocked by Firefox
                // with a self-signed certificate. Production uses Warning so
                // real connectivity issues surface.
                .configureLogging(process.env.NODE_ENV === 'development' ? LogLevel.None : LogLevel.Warning)
                .build();

            connection.on('switch', (payload: SwitchEvent) => {
                handlersRef.current.onSwitch?.(payload);
            });
            connection.on('sensor', (payload: SensorEvent) => {
                handlersRef.current.onSensor?.(payload);
            });
            connection.on('device-created', (payload: DeviceCreatedEvent) => {
                handlersRef.current.onDeviceCreated?.(payload);
            });

            connection.onclose(() => {
                missedEvents = true;
                startWhenBack(!authFailed);
            });
            connection.onreconnected(() => {
                handlersRef.current.onReconnected?.();
            });

            await connect();
        })();

        return () => {
            cancelled = true;
            stopWaiting();
            // Suppress AbortError from stopping a connection that is still
            // negotiating. See the StrictMode double-mount note above.
            connection?.stop().catch(() => { });
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
}
