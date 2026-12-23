import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, waitFor, cleanup } from '@testing-library/react';
import { useBackToClose } from '@/lib/useBackToClose';

function popped() {
    return new Promise<void>(resolve => window.addEventListener('popstate', () => resolve(), { once: true }));
}

async function goBack() {
    const done = popped();
    window.history.back();
    await done;
}

function overlayState() {
    return (window.history.state as Record<string, unknown> | null)?.gargeOverlay;
}

describe('useBackToClose', () => {
    afterEach(async () => {
        cleanup();
        // Lets the step back from an unmounted overlay finish before the next test.
        await new Promise(resolve => setTimeout(resolve, 50));
        window.history.replaceState(null, '');
    });

    it('closes on back', async () => {
        const onClose = vi.fn();
        renderHook(() => useBackToClose(true, onClose));
        expect(overlayState()).toBeDefined();

        await goBack();

        expect(onClose).toHaveBeenCalledTimes(1);
        expect(overlayState()).toBeUndefined();
    });

    it('removes its entry when closed another way', async () => {
        const onClose = vi.fn();
        const { rerender } = renderHook(({ open }) => useBackToClose(open, onClose), { initialProps: { open: true } });

        const done = popped();
        rerender({ open: false });
        await done;

        expect(overlayState()).toBeUndefined();
        expect(onClose).not.toHaveBeenCalled();
    });

    it('closes only the newest overlay', async () => {
        const closeFirst = vi.fn();
        const closeSecond = vi.fn();
        renderHook(() => useBackToClose(true, closeFirst));
        renderHook(() => useBackToClose(true, closeSecond));

        await goBack();

        expect(closeSecond).toHaveBeenCalledTimes(1);
        expect(closeFirst).not.toHaveBeenCalled();
    });

    it('keeps the entry of an overlay opened right after another closed', async () => {
        const first = renderHook(({ open }) => useBackToClose(open, vi.fn()), { initialProps: { open: true } });
        const done = popped();
        first.rerender({ open: false });
        // Our step back has started but not landed.
        await Promise.resolve();
        const onClose = vi.fn();
        renderHook(() => useBackToClose(true, onClose));
        await done;

        await waitFor(() => expect(overlayState()).toBeDefined());
        await goBack();

        expect(onClose).toHaveBeenCalledTimes(1);
    });

    it('stays open on back while not closable', async () => {
        const onClose = vi.fn();
        renderHook(() => useBackToClose(true, onClose, false));

        await goBack();

        expect(onClose).not.toHaveBeenCalled();
        await waitFor(() => expect(overlayState()).toBeDefined());
    });

    it('steps back once over a parent and child closed together', async () => {
        const go = vi.spyOn(window.history, 'go');
        const parent = renderHook(() => useBackToClose(true, vi.fn()));
        const child = renderHook(() => useBackToClose(true, vi.fn()));

        const done = popped();
        child.unmount();
        parent.unmount();
        await done;

        expect(go).toHaveBeenCalledTimes(1);
        expect(go).toHaveBeenCalledWith(-2);
        expect(overlayState()).toBeUndefined();
        go.mockRestore();
    });

    it('does not undo a link that also closes the overlay', async () => {
        const go = vi.spyOn(window.history, 'go');
        const link = document.createElement('a');
        link.href = '/shop';
        link.addEventListener('click', event => event.preventDefault());
        document.body.appendChild(link);
        const { unmount } = renderHook(() => useBackToClose(true, vi.fn()));
        link.addEventListener('click', () => unmount());

        link.click();
        await Promise.resolve();

        expect(go).not.toHaveBeenCalled();
        go.mockRestore();
        link.remove();
    });

    it('steps over an entry left behind by a closed overlay', async () => {
        const link = document.createElement('a');
        link.href = '/shop';
        link.addEventListener('click', event => event.preventDefault());
        document.body.appendChild(link);
        const { unmount } = renderHook(() => useBackToClose(true, vi.fn()));
        link.addEventListener('click', () => unmount());
        link.click();
        window.history.pushState({ page: 'shop' }, '');
        await Promise.resolve();
        link.remove();
        const go = vi.spyOn(window.history, 'go');

        await goBack();
        await new Promise(resolve => setTimeout(resolve, 50));

        expect(go).toHaveBeenCalledWith(-1);
        expect(overlayState()).toBeUndefined();
        go.mockRestore();
    });

    it('steps back only over its own entry when closed on the page a link opened', async () => {
        const link = document.createElement('a');
        link.href = '/automations';
        link.addEventListener('click', event => event.preventDefault());
        document.body.appendChild(link);
        const drawer = renderHook(() => useBackToClose(true, vi.fn()));
        link.addEventListener('click', () => drawer.unmount());
        link.click();
        window.history.pushState({ page: 'automations' }, '');
        await new Promise(resolve => setTimeout(resolve, 10));
        link.remove();
        const form = renderHook(({ open }) => useBackToClose(open, vi.fn()), { initialProps: { open: true } });
        const go = vi.spyOn(window.history, 'go');

        const done = popped();
        form.rerender({ open: false });
        await done;

        expect(go).toHaveBeenCalledTimes(1);
        expect(go).toHaveBeenCalledWith(-1);
        expect(window.history.state).toEqual({ page: 'automations' });
        go.mockRestore();
    });

    it('does not step back after a link moved on', async () => {
        const go = vi.spyOn(window.history, 'go');
        const { unmount } = renderHook(() => useBackToClose(true, vi.fn()));
        window.history.pushState({ page: 'next' }, '');

        unmount();
        await Promise.resolve();

        expect(go).not.toHaveBeenCalled();
        go.mockRestore();
    });

    describe('without a user gesture', () => {
        const activation = { isActive: false };
        afterEach(() => {
            Reflect.deleteProperty(navigator, 'userActivation');
        });

        it('adds the entry on the next tap', async () => {
            Object.defineProperty(navigator, 'userActivation', { value: activation, configurable: true });
            activation.isActive = false;
            const onClose = vi.fn();
            renderHook(() => useBackToClose(true, onClose));
            expect(overlayState()).toBeUndefined();

            activation.isActive = true;
            document.body.click();
            expect(overlayState()).toBeDefined();

            await goBack();
            expect(onClose).toHaveBeenCalledTimes(1);
        });

        it('adds no entry when closed before any tap', async () => {
            Object.defineProperty(navigator, 'userActivation', { value: activation, configurable: true });
            activation.isActive = false;
            const go = vi.spyOn(window.history, 'go');
            const { rerender } = renderHook(({ open }) => useBackToClose(open, vi.fn()), { initialProps: { open: true } });

            rerender({ open: false });
            activation.isActive = true;
            document.body.click();
            await Promise.resolve();

            expect(overlayState()).toBeUndefined();
            expect(go).not.toHaveBeenCalled();
            go.mockRestore();
        });
    });
});
