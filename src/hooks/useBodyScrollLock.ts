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

let touchStartX = 0;
let touchStartY = 0;
// A touch from the screen edge is 'pending' until it has moved far enough to tell its direction.
let edgeSwipe: 'pending' | 'sideways' | 'vertical' | null = null;

// Safari's back and forward swipe starts at the screen edge, and a blocked touchmove cancels it.
const EDGE_SWIPE_PX = 32;
const EDGE_DECIDE_PX = 10;

// Elements that scroll on their own keep their drags. A single-line field keeps sideways drags, for caret
// moves and text selection. Other drags on it go to the panel around it, or are blocked, since they would
// pan the page above the keyboard.
function ownsDrag(target: EventTarget | null, sideways: boolean): boolean {
    for (let el = target instanceof Element ? target : null; el && el !== document.body; el = el.parentElement) {
        if (el.matches('input, select')) {
            if (sideways) return true;
            continue;
        }
        const style = getComputedStyle(el);
        if (/(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight) return true;
        if (/(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth) return true;
    }
    return false;
}

function onTouchStart(event: TouchEvent) {
    const touch = event.touches?.[0];
    if (!touch) return;
    touchStartX = touch.clientX;
    touchStartY = touch.clientY;
    const fromEdge = touch.clientX < EDGE_SWIPE_PX || touch.clientX > window.innerWidth - EDGE_SWIPE_PX;
    edgeSwipe = fromEdge ? 'pending' : null;
}

function onTouchMove(event: TouchEvent) {
    if (event.touches?.length > 1) return;
    const touch = event.touches?.[0];
    const dx = touch ? Math.abs(touch.clientX - touchStartX) : 0;
    const dy = touch ? Math.abs(touch.clientY - touchStartY) : 0;
    // An edge touch stays free while its direction is unclear and for the rest of a sideways swipe.
    // A drag that turns out to go up or down is blocked like any other.
    if (edgeSwipe === 'pending' && Math.max(dx, dy) >= EDGE_DECIDE_PX) edgeSwipe = dx >= dy ? 'sideways' : 'vertical';
    if (edgeSwipe === 'pending' || edgeSwipe === 'sideways') return;
    // Clearly sideways only, so a diagonal drag does not pan the page.
    const sideways = dx > 2 * dy;
    if (!ownsDrag(event.target, sideways)) event.preventDefault();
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
    document.addEventListener('touchstart', onTouchStart, { passive: true });
    document.addEventListener('touchmove', onTouchMove, { passive: false });
    publishVisualViewport();
    window.visualViewport?.addEventListener('resize', publishVisualViewport);
    window.visualViewport?.addEventListener('scroll', publishVisualViewport);
}

function unlock() {
    const body = document.body.style;
    if (previous) Object.assign(body, previous);
    document.documentElement.style.overscrollBehavior = previousOverscroll;
    document.removeEventListener('touchstart', onTouchStart);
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
