import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

function touch(type: string, target: Element, x: number, y: number) {
    const event = new Event(type, { bubbles: true, cancelable: true });
    Object.defineProperty(event, 'touches', { value: [{ clientX: x, clientY: y }] });
    target.dispatchEvent(event);
    return event.defaultPrevented;
}

// Returns whether the drag was blocked.
function drag(target: Element, dx = 0, dy = 40) {
    touch('touchstart', target, 100, 100);
    return touch('touchmove', target, 100 + dx, 100 + dy);
}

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

    it('blocks drags on the backdrop and up or down drags on a field, but not sideways drags on a field', () => {
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const backdrop = document.createElement('div');
        const input = document.createElement('input');
        document.body.append(backdrop, input);
        const { unmount } = renderHook(() => useBodyScrollLock(true));

        expect(drag(backdrop)).toBe(true);
        expect(drag(input, 0, 40)).toBe(true);
        expect(drag(input, 40, 5)).toBe(false);

        unmount();
        expect(drag(backdrop)).toBe(false);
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
});
