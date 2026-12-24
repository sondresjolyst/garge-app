'use client';

import { useLayoutEffect, useState, useSyncExternalStore } from 'react';

// Tailwind's sm breakpoint. Narrower screens are phones.
const PHONE_QUERY = '(max-width: 639px)';

function subscribe(onChange: () => void) {
    const query = window.matchMedia?.(PHONE_QUERY);
    query?.addEventListener('change', onChange);
    return () => query?.removeEventListener('change', onChange);
}

const isPhoneNow = () => window.matchMedia?.(PHONE_QUERY).matches ?? false;
const isPhoneOnServer = () => false;

/** Whether the screen is phone sized. False on the server. */
export function useIsPhone(): boolean {
    return useSyncExternalStore(subscribe, isPhoneNow, isPhoneOnServer);
}

let viewCount = 0;
let viewPath = '';
let restoration: ScrollRestoration = 'auto';
let restoreTimer = 0;

// Hiding the app clamps the page to the top, so the history entry under the view keeps a scroll of 0.
// The browser would restore that on the step back that closes the view. Restoration stays manual
// until that step has landed.
function restoreScrollRestoration() {
    window.removeEventListener('popstate', onStepBack);
    window.clearTimeout(restoreTimer);
    if (viewCount === 0) window.history.scrollRestoration = restoration;
}

function onStepBack() {
    window.setTimeout(restoreScrollRestoration, 0);
}

/**
 * On a phone, shows an open overlay as a full-screen view in the page instead of on top of it.
 * The app behind is hidden but stays mounted, and the page scrolls with the view, so the phone
 * keyboard moves the view like any page. Closing shows the app again at its scroll offset.
 * The choice is made when the overlay opens. Returns whether the overlay is shown as a view.
 * Render it with PhoneView when it is.
 */
export function usePhoneView(open: boolean): boolean {
    const phone = useIsPhone();
    // Decided when the overlay opens and kept until it closes, so turning the phone does not swap
    // the view for the overlay halfway through.
    const [openedOnPhone, setOpenedOnPhone] = useState<boolean | null>(null);
    if (open && openedOnPhone === null) setOpenedOnPhone(phone);
    if (!open && openedOnPhone !== null) setOpenedOnPhone(null);
    const active = open && (openedOnPhone ?? phone);

    // Before paint, so the app never shows next to the view.
    useLayoutEffect(() => {
        if (!active) return;
        // The offset of the page or view below, put back when this view closes.
        const below = window.scrollY;
        if (viewCount === 0) {
            viewPath = window.location.pathname;
            window.removeEventListener('popstate', onStepBack);
            window.clearTimeout(restoreTimer);
            if (window.history.scrollRestoration !== 'manual') restoration = window.history.scrollRestoration;
            window.history.scrollRestoration = 'manual';
            document.documentElement.dataset.phoneView = '';
        }
        window.scrollTo(0, 0);
        viewCount++;
        return () => {
            viewCount--;
            if (viewCount > 0) {
                window.scrollTo(0, below);
                return;
            }
            delete document.documentElement.dataset.phoneView;
            // A view that closes because a link moved on leaves the new page where the router put it.
            if (window.location.pathname === viewPath) window.scrollTo(0, below);
            window.addEventListener('popstate', onStepBack, { once: true });
            restoreTimer = window.setTimeout(restoreScrollRestoration, 1000);
        };
    }, [active]);

    return active;
}
