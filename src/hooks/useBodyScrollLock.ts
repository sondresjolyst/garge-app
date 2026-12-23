'use client';

import { useEffect } from 'react';

/**
 * Keeps the page behind a modal or drawer still while it is open, also on iPhone with the
 * keyboard up. On touch screens the body is fixed at its scroll offset, and one-finger drags
 * only move elements that scroll themselves. With a mouse, hiding the overflow is enough and
 * sticky headers stay in place. While locked, --visual-viewport-top and --visual-viewport-height
 * hold the visible area above the keyboard. Restores everything once no lock is active, so it
 * is safe to nest.
 */
let lockCount = 0;
let scrollY = 0;
let fixedBody = false;
let lockedPath = '';
let previous: Pick<CSSStyleDeclaration, 'position' | 'top' | 'left' | 'right' | 'overflow'> | null = null;
let previousOverscroll = '';

// Fields and elements that scroll on their own keep their drags: caret moves, text selection and panel scrolling.
function ownsDrag(target: EventTarget | null): boolean {
    for (let el = target instanceof Element ? target : null; el && el !== document.body; el = el.parentElement) {
        if (el.matches('input, textarea, select, [contenteditable="true"]')) return true;
        const style = getComputedStyle(el);
        if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) return true;
        if (/(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth) return true;
    }
    return false;
}

function onTouchMove(event: TouchEvent) {
    if (event.touches?.length > 1) return;
    if (!ownsDrag(event.target)) event.preventDefault();
}

function publishVisualViewport() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement.style;
    root.setProperty('--visual-viewport-top', `${viewport.offsetTop}px`);
    root.setProperty('--visual-viewport-height', `${viewport.height}px`);
}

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
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    publishVisualViewport();
    window.visualViewport?.addEventListener('resize', publishVisualViewport);
    window.visualViewport?.addEventListener('scroll', publishVisualViewport);
}

function unlock() {
    const body = document.body.style;
    if (previous) Object.assign(body, previous);
    document.documentElement.style.overscrollBehavior = previousOverscroll;
    document.removeEventListener('touchmove', onTouchMove);
    window.visualViewport?.removeEventListener('resize', publishVisualViewport);
    window.visualViewport?.removeEventListener('scroll', publishVisualViewport);
    document.documentElement.style.removeProperty('--visual-viewport-top');
    document.documentElement.style.removeProperty('--visual-viewport-height');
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
