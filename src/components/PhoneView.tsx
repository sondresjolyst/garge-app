'use client';

import React from 'react';
import { createPortal } from 'react-dom';

interface PhoneViewProps {
    /** The view's header, kept at the top while the view scrolls. */
    header?: React.ReactNode;
    children: React.ReactNode;
    labelledBy?: string;
    role?: 'dialog' | 'alertdialog';
}

/**
 * The full-screen view an overlay becomes on a phone, see usePhoneView. It sits in the page
 * flow, so the page scrolls it.
 */
export default function PhoneView({ header, children, labelledBy, role = 'dialog' }: PhoneViewProps) {
    return createPortal(
        <div data-phone-view-root role={role} aria-modal="true" aria-labelledby={labelledBy} className="relative min-h-dvh bg-gray-900 text-gray-200">
            {header && <div className="sticky top-0 z-10 bg-gray-900">{header}</div>}
            {children}
        </div>,
        document.body,
    );
}
