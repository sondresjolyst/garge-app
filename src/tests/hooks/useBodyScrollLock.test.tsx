import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

function pointer(coarse: boolean) {
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: (query: string) => ({ matches: coarse && query.includes('coarse'), media: query }) as MediaQueryList,
    });
}

describe('useBodyScrollLock', () => {
    afterEach(() => {
        document.body.innerHTML = '';
        vi.restoreAllMocks();
    });

    it('fixes the body at its scroll offset and puts the page back on close', () => {
        pointer(true);
        Object.defineProperty(window, 'scrollY', { value: 640, configurable: true });
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

        const { unmount } = renderHook(() => useBodyScrollLock(true));
        expect(document.body.style.position).toBe('fixed');
        expect(document.body.style.top).toBe('-640px');

        unmount();
        expect(document.body.style.position).toBe('');
        expect(document.body.style.top).toBe('');
        expect(scrollTo).toHaveBeenCalledWith(0, 640);
    });

    it('stays locked until the last of two nested locks closes', () => {
        pointer(true);
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const outer = renderHook(() => useBodyScrollLock(true));
        const inner = renderHook(() => useBodyScrollLock(true));

        inner.unmount();
        expect(document.body.style.position).toBe('fixed');
        outer.unmount();
        expect(document.body.style.position).toBe('');
    });

    it('turns off touch panning on the page while locked', () => {
        pointer(true);
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const { unmount } = renderHook(() => useBodyScrollLock(true));
        expect(document.documentElement.style.touchAction).toBe('none');

        unmount();
        expect(document.documentElement.style.touchAction).toBe('');
    });

    it('only hides the overflow with a mouse, so sticky headers stay put', () => {
        pointer(false);
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const { unmount } = renderHook(() => useBodyScrollLock(true));
        expect(document.body.style.overflow).toBe('hidden');
        expect(document.body.style.position).toBe('');

        unmount();
        expect(document.body.style.overflow).toBe('');
        expect(scrollTo).not.toHaveBeenCalled();
    });

    it('leaves the new page where it is when a link closed the lock', () => {
        pointer(true);
        Object.defineProperty(window, 'scrollY', { value: 640, configurable: true });
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const { unmount } = renderHook(() => useBodyScrollLock(true));

        window.history.pushState({}, '', '/automations');
        unmount();

        expect(document.body.style.position).toBe('');
        expect(scrollTo).not.toHaveBeenCalled();
        window.history.pushState({}, '', '/');
    });

    it('turns off touch panning on a scroll area in a dialog until it has something to scroll', () => {
        pointer(true);
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const dialog = document.createElement('div');
        dialog.setAttribute('role', 'dialog');
        const empty = document.createElement('div');
        empty.style.overflowY = 'auto';
        const full = document.createElement('div');
        full.style.overflowY = 'auto';
        Object.defineProperty(full, 'scrollHeight', { value: 800 });
        Object.defineProperty(full, 'clientHeight', { value: 400 });
        dialog.append(empty, full);
        document.body.append(dialog);
        const { unmount } = renderHook(() => useBodyScrollLock(true));

        expect(empty.style.touchAction).toBe('none');
        expect(full.style.touchAction).toBe('');

        Object.defineProperty(empty, 'scrollHeight', { value: 900, configurable: true });
        Object.defineProperty(empty, 'clientHeight', { value: 400, configurable: true });
        window.dispatchEvent(new Event('resize'));
        expect(empty.style.touchAction).toBe('');

        Object.defineProperty(empty, 'scrollHeight', { value: 400, configurable: true });
        window.dispatchEvent(new Event('resize'));
        expect(empty.style.touchAction).toBe('none');

        unmount();
        expect(empty.style.touchAction).toBe('');
    });
});
