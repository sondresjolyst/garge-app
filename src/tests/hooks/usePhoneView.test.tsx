import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { usePhoneView } from '@/hooks/usePhoneView';

let onScreenChange: (() => void) | null = null;

function screen(phone: boolean) {
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: (query: string) => ({
            matches: phone && query.includes('max-width'),
            media: query,
            addEventListener: (_: string, listener: () => void) => { onScreenChange = listener; },
            removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    });
}

describe('usePhoneView', () => {
    afterEach(() => {
        vi.restoreAllMocks();
        window.history.pushState({}, '', '/');
    });

    it('replaces the app with the view on a phone and puts the page back on close', () => {
        screen(true);
        Object.defineProperty(window, 'scrollY', { value: 480, configurable: true });
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

        const { result, rerender } = renderHook(({ open }) => usePhoneView(open), { initialProps: { open: true } });
        expect(result.current).toBe(true);
        expect(document.documentElement.dataset.phoneView).toBe('');
        expect(scrollTo).toHaveBeenLastCalledWith(0, 0);

        rerender({ open: false });
        expect(result.current).toBe(false);
        expect(document.documentElement.dataset.phoneView).toBeUndefined();
        expect(scrollTo).toHaveBeenLastCalledWith(0, 480);
    });

    it('keeps the browser from scrolling the page to the top on the step back that closes the view', () => {
        vi.useFakeTimers();
        screen(true);
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        window.history.scrollRestoration = 'auto';
        const { unmount } = renderHook(() => usePhoneView(true));
        expect(window.history.scrollRestoration).toBe('manual');

        unmount();
        expect(window.history.scrollRestoration).toBe('manual');
        window.dispatchEvent(new PopStateEvent('popstate'));
        vi.runAllTimers();
        expect(window.history.scrollRestoration).toBe('auto');
        vi.useRealTimers();
    });

    it('stays a view when the phone is turned to a wider screen, until it closes', () => {
        screen(true);
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const { result, rerender } = renderHook(({ open }) => usePhoneView(open), { initialProps: { open: true } });
        expect(result.current).toBe(true);

        act(() => { screen(false); onScreenChange?.(); });
        expect(result.current).toBe(true);
        expect(document.documentElement.dataset.phoneView).toBe('');

        rerender({ open: false });
        rerender({ open: true });
        expect(result.current).toBe(false);
        rerender({ open: false });
    });

    it('leaves wider screens to the overlay', () => {
        screen(false);
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

        const { result } = renderHook(() => usePhoneView(true));

        expect(result.current).toBe(false);
        expect(document.documentElement.dataset.phoneView).toBeUndefined();
        expect(scrollTo).not.toHaveBeenCalled();
    });

    it('keeps the app hidden until the last of two views closes', () => {
        screen(true);
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const first = renderHook(() => usePhoneView(true));
        const second = renderHook(() => usePhoneView(true));

        second.unmount();
        expect(document.documentElement.dataset.phoneView).toBe('');
        first.unmount();
        expect(document.documentElement.dataset.phoneView).toBeUndefined();
    });

    it('puts a view back at its own offset when a view opened over it closes', () => {
        screen(true);
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        Object.defineProperty(window, 'scrollY', { value: 480, configurable: true });
        const first = renderHook(() => usePhoneView(true));
        Object.defineProperty(window, 'scrollY', { value: 600, configurable: true });
        const second = renderHook(() => usePhoneView(true));
        expect(scrollTo).toHaveBeenLastCalledWith(0, 0);

        second.unmount();
        expect(scrollTo).toHaveBeenLastCalledWith(0, 600);
        first.unmount();
        expect(scrollTo).toHaveBeenLastCalledWith(0, 480);
    });

    it('leaves the new page where it is when a link closed the view', () => {
        screen(true);
        Object.defineProperty(window, 'scrollY', { value: 480, configurable: true });
        const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const { unmount } = renderHook(() => usePhoneView(true));

        window.history.pushState({}, '', '/automations');
        unmount();

        expect(scrollTo).not.toHaveBeenCalledWith(0, 480);
    });
});
