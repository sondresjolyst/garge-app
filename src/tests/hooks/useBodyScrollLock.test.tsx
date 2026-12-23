import { describe, it, expect, vi, afterEach } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';

function drag(target: Element) {
    const event = new Event('touchmove', { bubbles: true, cancelable: true });
    target.dispatchEvent(event);
    return event.defaultPrevented;
}

describe('useBodyScrollLock', () => {
    afterEach(() => {
        document.body.innerHTML = '';
        vi.restoreAllMocks();
    });

    it('fixes the body at its scroll offset and puts the page back on close', () => {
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
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const outer = renderHook(() => useBodyScrollLock(true));
        const inner = renderHook(() => useBodyScrollLock(true));

        inner.unmount();
        expect(document.body.style.position).toBe('fixed');
        outer.unmount();
        expect(document.body.style.position).toBe('');
    });

    it('blocks drags on the backdrop but not in fields', () => {
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
        const backdrop = document.createElement('div');
        const input = document.createElement('input');
        document.body.append(backdrop, input);
        const { unmount } = renderHook(() => useBodyScrollLock(true));

        expect(drag(backdrop)).toBe(true);
        expect(drag(input)).toBe(false);

        unmount();
        expect(drag(backdrop)).toBe(false);
    });
});
