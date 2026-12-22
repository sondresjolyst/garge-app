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

    it('does not step back after a link moved on', () => {
        const back = vi.spyOn(window.history, 'back');
        const { unmount } = renderHook(() => useBackToClose(true, vi.fn()));
        window.history.pushState({ page: 'next' }, '');

        unmount();

        expect(back).not.toHaveBeenCalled();
        back.mockRestore();
    });
});
