'use client';

import { useEffect } from 'react';

/**
 * Keeps the page behind a modal or drawer still while it is open. On touch screens the body is
 * fixed at its scroll offset. With a mouse, hiding the overflow is enough and sticky headers stay
 * in place. Overlays with text fields open as phone views on phones instead, see usePhoneView.
 * Restores everything once no lock is active, so it is safe to nest.
 */
let lockCount = 0;
let scrollY = 0;
let fixedBody = false;
let lockedPath = '';
let previous: Pick<CSSStyleDeclaration, 'position' | 'top' | 'left' | 'right' | 'overflow'> | null = null;
let previousOverscroll = '';

function lock() {
    const body = document.body.style;
    scrollY = window.scrollY;
    lockedPath = window.location.pathname;
    fixedBody = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    previous = { position: body.position, top: body.top, left: body.left, right: body.right, overflow: body.overflow };
    previousOverscroll = document.documentElement.style.overscrollBehavior;
    if (fixedBody) {
        body.position = 'fixed';
        body.top = `-${scrollY}px`;
        body.left = '0';
        body.right = '0';
    }
    body.overflow = 'hidden';
    document.documentElement.style.overscrollBehavior = 'none';
}

function unlock() {
    const body = document.body.style;
    if (previous) Object.assign(body, previous);
    document.documentElement.style.overscrollBehavior = previousOverscroll;
    // A lock that ends because a link moved on leaves the new page where the router put it.
    if (fixedBody && window.location.pathname === lockedPath) window.scrollTo(0, scrollY);
}

export function useBodyScrollLock(enabled: boolean) {
    useEffect(() => {
        if (!enabled) return;
        if (lockCount === 0) lock();
        lockCount++;
        return () => {
            lockCount--;
            if (lockCount === 0) unlock();
        };
    }, [enabled]);
}
