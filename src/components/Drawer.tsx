'use client';

import React from 'react';
import { useEscapeKey } from '@/lib/useEscapeKey';
import { useBackToClose } from '@/lib/useBackToClose';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { usePhoneView } from '@/hooks/usePhoneView';
import PhoneView from './PhoneView';

export interface DrawerProps {
    /** Whether the drawer is mounted. When false, nothing is rendered. */
    open: boolean;
    /** Called on backdrop click, Escape and the back gesture (unless `closable` is false). */
    onClose: () => void;
    children: React.ReactNode;
    /** Guards backdrop-click, Escape and back, for example while submitting. Defaults to true. */
    closable?: boolean;
    /** Maps to aria-labelledby on the dialog. */
    labelledBy?: string;
    /** Tailwind classes for the outer fixed container. */
    containerClassName?: string;
    /** Tailwind classes for the backdrop element. */
    backdropClassName?: string;
    /** Tailwind classes for the sliding panel that holds `children`. */
    panelClassName?: string;
    /** Opens as a full-screen view on phones, for drawers with text fields. See usePhoneView. */
    phoneView?: boolean;
    /** Tailwind classes for the box that holds `children` in the phone view. */
    phoneViewClassName?: string;
}

/**
 * Slide-in panel shell. Handles the fixed backdrop, close-on-backdrop-click,
 * Escape-to-close, dialog ARIA attributes, and body scroll lock while open.
 *
 * Positioning and slide direction are driven by `panelClassName` so each call
 * site keeps its exact look; this component only owns the shared behavior. For
 * drawers with bespoke enter/exit transitions, manage the panel transform
 * classes yourself and keep `open` mounted across the animation.
 */
const Drawer: React.FC<DrawerProps> = ({
    open,
    onClose,
    children,
    closable = true,
    labelledBy,
    containerClassName = 'fixed inset-0 z-50',
    backdropClassName = 'absolute inset-0 bg-black/60 backdrop-blur-sm',
    panelClassName = '',
    phoneView = false,
    phoneViewClassName = '',
}) => {
    useEscapeKey(open && closable, onClose);
    useBackToClose(open, onClose, closable);
    const asView = usePhoneView(open && phoneView);
    useBodyScrollLock(open && !asView);

    if (!open) return null;

    if (asView) {
        return (
            <PhoneView labelledBy={labelledBy}>
                <div className={phoneViewClassName}>{children}</div>
            </PhoneView>
        );
    }

    const handleBackdrop = () => { if (closable) onClose(); };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={containerClassName}
        >
            <div className={backdropClassName} aria-hidden onClick={handleBackdrop} />
            <div className={panelClassName}>
                {children}
            </div>
        </div>
    );
};

export default Drawer;
