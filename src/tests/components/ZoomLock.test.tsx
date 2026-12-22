import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';
import ZoomLock from '@/components/ZoomLock';
import { viewport } from '@/app/layout';

vi.mock('next/font/google', () => ({ JetBrains_Mono: () => ({ variable: '' }) }));

function gesture(type: string) {
    const event = new Event(type, { cancelable: true });
    document.dispatchEvent(event);
    return event;
}

function setTouchPoints(points: number) {
    Object.defineProperty(navigator, 'maxTouchPoints', { value: points, configurable: true });
}

describe('ZoomLock', () => {
    beforeEach(() => setTouchPoints(5));

    it('leaves trackpad pinch alone on a desktop without touch', () => {
        setTouchPoints(0);
        render(<ZoomLock />);

        expect(gesture('gesturestart').defaultPrevented).toBe(false);
    });

    it('cancels the iOS pinch gesture', () => {
        render(<ZoomLock />);

        expect(gesture('gesturestart').defaultPrevented).toBe(true);
        expect(gesture('gesturechange').defaultPrevented).toBe(true);
        expect(gesture('gestureend').defaultPrevented).toBe(true);
    });

    it('stops cancelling when it unmounts', () => {
        const { unmount } = render(<ZoomLock />);
        unmount();

        expect(gesture('gesturestart').defaultPrevented).toBe(false);
    });

    it('locks the viewport scale', () => {
        expect(viewport).toMatchObject({ maximumScale: 1, userScalable: false });
    });
});
