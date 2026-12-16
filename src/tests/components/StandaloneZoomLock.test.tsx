import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import StandaloneZoomLock from '@/components/StandaloneZoomLock';

const DEFAULT = 'width=device-width, initial-scale=1';

function setStandalone(standalone: boolean) {
    vi.stubGlobal('matchMedia', (query: string) => ({
        matches: standalone && query === '(display-mode: standalone)',
        media: query,
        addEventListener: () => { },
        removeEventListener: () => { },
    }));
}

function viewportContent() {
    return document.querySelector('meta[name="viewport"]')?.getAttribute('content');
}

function pinch() {
    const event = new Event('gesturestart', { cancelable: true });
    document.dispatchEvent(event);
    return event;
}

describe('StandaloneZoomLock', () => {
    beforeEach(() => {
        document.head.innerHTML = `<meta name="viewport" content="${DEFAULT}">`;
    });

    afterEach(() => {
        vi.unstubAllGlobals();
        document.head.innerHTML = '';
    });

    it('turns off zoom in the installed app', () => {
        setStandalone(true);
        render(<StandaloneZoomLock />);

        expect(viewportContent()).toBe(`${DEFAULT}, maximum-scale=1, user-scalable=no`);
        expect(pinch().defaultPrevented).toBe(true);
    });

    it('leaves zoom on in a browser tab', () => {
        setStandalone(false);
        render(<StandaloneZoomLock />);

        expect(viewportContent()).toBe(DEFAULT);
        expect(pinch().defaultPrevented).toBe(false);
    });

    it('gives zoom back when it unmounts', () => {
        setStandalone(true);
        const { unmount } = render(<StandaloneZoomLock />);
        unmount();

        expect(viewportContent()).toBe(DEFAULT);
        expect(pinch().defaultPrevented).toBe(false);
    });
});
