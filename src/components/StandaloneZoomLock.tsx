"use client";

import { useEffect } from 'react';

const LOCK = ', maximum-scale=1, user-scalable=no';

function isStandalone(): boolean {
    const iosStandalone = (navigator as Navigator & { standalone?: boolean }).standalone === true;
    return iosStandalone || window.matchMedia('(display-mode: standalone)').matches;
}

/**
 * Turns off pinch and double-tap zoom when Garge runs as an installed app on the home screen. A
 * browser tab keeps zoom. iOS ignores user-scalable=no, so a pinch gesture is also cancelled there.
 */
export default function StandaloneZoomLock() {
    useEffect(() => {
        if (!isStandalone()) return;
        const meta = document.querySelector<HTMLMetaElement>('meta[name="viewport"]');
        const original = meta?.getAttribute('content') ?? null;
        if (meta && original !== null) meta.setAttribute('content', original + LOCK);

        const cancel = (event: Event) => event.preventDefault();
        document.addEventListener('gesturestart', cancel);
        document.documentElement.classList.add('standalone');

        return () => {
            if (meta && original !== null) meta.setAttribute('content', original);
            document.removeEventListener('gesturestart', cancel);
            document.documentElement.classList.remove('standalone');
        };
    }, []);

    return null;
}
