'use client';

import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

interface PhoneViewProps {
    /** The view's header, kept at the top while the view scrolls. */
    header?: React.ReactNode;
    children: React.ReactNode;
    labelledBy?: string;
    label?: string;
    role?: 'dialog' | 'alertdialog';
    /** The view's background. */
    background?: string;
}

/**
 * The full-screen view an overlay becomes on a phone, see usePhoneView. It sits in the page
 * flow, so the page scrolls it. Focus moves into the view and goes back to the opener on close.
 */
export default function PhoneView({ header, children, labelledBy, label, role = 'dialog', background = 'bg-gray-900' }: PhoneViewProps) {
    const rootRef = useRef<HTMLDivElement>(null);
    // Read while rendering, before a field inside the view takes focus in its own effect.
    const [opener] = useState(() => document.activeElement as HTMLElement | null);

    useEffect(() => {
        const root = rootRef.current;
        if (root && !root.contains(document.activeElement)) root.focus({ preventScroll: true });
        return () => {
            // The opener is hidden until the app shows again, after this view is gone.
            window.setTimeout(() => {
                if (opener?.isConnected) opener.focus({ preventScroll: true });
            }, 0);
        };
    }, [opener]);

    return createPortal(
        <div ref={rootRef} tabIndex={-1} data-phone-view-root role={role} aria-modal="true" aria-labelledby={labelledBy} aria-label={label} className={`relative min-h-dvh outline-none text-gray-200 ${background}`}>
            {header && <div className={`sticky top-0 z-10 ${background}`}>{header}</div>}
            {children}
        </div>,
        document.body,
    );
}
