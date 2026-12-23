'use client';

import { useEffect } from 'react';

/**
 * Keeps the page behind a modal or drawer still while it is open, also on iPhone with the
 * keyboard up. On touch screens the body is fixed at its scroll offset. Touches pan nothing
 * except elements that have something to scroll, which Safari reads from touch-action before
 * the touch starts. Safari's edge swipe still goes back. With a mouse, hiding the overflow is
 * enough and sticky headers stay in place. While locked, --visual-viewport-top and
 * --visual-viewport-height hold the visible area above the keyboard. Restores everything once
 * no lock is active, so it is safe to nest.
 */
let lockCount = 0;
let scrollY = 0;
let fixedBody = false;
let lockedPath = '';
let previous: Pick<CSSStyleDeclaration, 'position' | 'top' | 'left' | 'right' | 'overflow'> | null = null;
let previousRoot: Pick<CSSStyleDeclaration, 'overscrollBehavior' | 'touchAction'> | null = null;
let observer: MutationObserver | null = null;

// Elements that can be scroll areas: Tailwind overflow classes or an inline overflow style.
const SCROLLERS = '[class*="overflow-"], [style*="overflow"]';

// Scroll areas in an open dialog with nothing to scroll, and the touch-action they had before.
const idle = new Map<HTMLElement, string>();

function canScroll(el: HTMLElement, style: CSSStyleDeclaration): boolean {
    const y = /(auto|scroll)/.test(style.overflowY) && el.scrollHeight > el.clientHeight;
    const x = /(auto|scroll)/.test(style.overflowX) && el.scrollWidth > el.clientWidth;
    return x || y;
}

// A scroll area resets touch-action for its content, so one with nothing to scroll would hand
// the drag to the page. Those get touch-action none until they have content to scroll.
function updateIdleScrollers() {
    const seen = new Set<HTMLElement>();
    const dialogs = document.querySelectorAll<HTMLElement>('[role=dialog]:not([aria-hidden=true]), [role=alertdialog]:not([aria-hidden=true])');
    dialogs.forEach(dialog => {
        [dialog, ...dialog.querySelectorAll<HTMLElement>(SCROLLERS)].forEach(el => {
            const style = getComputedStyle(el);
            if (!/(auto|scroll)/.test(style.overflowY + style.overflowX)) return;
            if (canScroll(el, style)) return;
            seen.add(el);
            if (!idle.has(el)) {
                idle.set(el, el.style.touchAction);
                el.style.touchAction = 'none';
            }
        });
    });
    idle.forEach((before, el) => {
        if (seen.has(el)) return;
        el.style.touchAction = before;
        idle.delete(el);
    });
}

function publishVisualViewport() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const root = document.documentElement.style;
    root.setProperty('--visual-viewport-top', `${viewport.offsetTop}px`);
    root.setProperty('--visual-viewport-height', `${viewport.height}px`);
}

function onViewportChange() {
    publishVisualViewport();
    updateIdleScrollers();
}

function lock() {
    const body = document.body.style;
    const root = document.documentElement.style;
    scrollY = window.scrollY;
    lockedPath = window.location.pathname;
    fixedBody = window.matchMedia?.('(pointer: coarse)').matches ?? false;
    previous = { position: body.position, top: body.top, left: body.left, right: body.right, overflow: body.overflow };
    previousRoot = { overscrollBehavior: root.overscrollBehavior, touchAction: root.touchAction };
    if (fixedBody) {
        body.position = 'fixed';
        body.top = `-${scrollY}px`;
        body.left = '0';
        body.right = '0';
    }
    body.overflow = 'hidden';
    root.overscrollBehavior = 'none';
    root.touchAction = 'none';
    // Measurement only: ?lock=a sets touch-action none on every element in a dialog, ?lock=b also turns off text selection there.
    const variant = new URLSearchParams(window.location.search).get('lock') ?? window.localStorage.getItem('lockVariant');
    if (variant === 'a' || variant === 'b' || variant === 'c') document.documentElement.dataset.lockVariant = variant;
    updateIdleScrollers();
    observer = new MutationObserver(updateIdleScrollers);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'aria-hidden'] });
    publishVisualViewport();
    window.visualViewport?.addEventListener('resize', onViewportChange);
    window.visualViewport?.addEventListener('scroll', publishVisualViewport);
    window.addEventListener('resize', updateIdleScrollers);
    document.addEventListener('touchend', updateIdleScrollers, { passive: true });
}

function unlock() {
    const body = document.body.style;
    const root = document.documentElement.style;
    if (previous) Object.assign(body, previous);
    if (previousRoot) Object.assign(root, previousRoot);
    delete document.documentElement.dataset.lockVariant;
    observer?.disconnect();
    observer = null;
    idle.forEach((before, el) => { el.style.touchAction = before; });
    idle.clear();
    window.visualViewport?.removeEventListener('resize', onViewportChange);
    window.visualViewport?.removeEventListener('scroll', publishVisualViewport);
    window.removeEventListener('resize', updateIdleScrollers);
    document.removeEventListener('touchend', updateIdleScrollers);
    root.removeProperty('--visual-viewport-top');
    root.removeProperty('--visual-viewport-height');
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
