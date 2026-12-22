"use client";

import { useEffect } from 'react';

const GESTURES = ['gesturestart', 'gesturechange', 'gestureend'] as const;

/**
 * Cancels the pinch gesture on touch screens, because iOS and iPadOS ignore user-scalable=no in
 * the viewport. Desktop Safari sends the same events for a trackpad pinch, so it keeps its zoom.
 */
export default function ZoomLock() {
    useEffect(() => {
        if (navigator.maxTouchPoints === 0) return;
        const cancel = (event: Event) => event.preventDefault();
        for (const gesture of GESTURES) document.addEventListener(gesture, cancel);
        return () => {
            for (const gesture of GESTURES) document.removeEventListener(gesture, cancel);
        };
    }, []);

    return null;
}
