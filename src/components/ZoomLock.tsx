"use client";

import { useEffect } from 'react';

const GESTURES = ['gesturestart', 'gesturechange', 'gestureend'] as const;

/**
 * Cancels the pinch gesture on iOS and iPadOS, which ignore user-scalable=no in the viewport.
 * The viewport in the root layout turns off zoom on other browsers.
 */
export default function ZoomLock() {
    useEffect(() => {
        const cancel = (event: Event) => event.preventDefault();
        for (const gesture of GESTURES) document.addEventListener(gesture, cancel);
        return () => {
            for (const gesture of GESTURES) document.removeEventListener(gesture, cancel);
        };
    }, []);

    return null;
}
