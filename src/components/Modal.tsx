'use client';

import React from 'react';
import { createPortal } from 'react-dom';
import { useEscapeKey } from '@/lib/useEscapeKey';
import { useBackToClose } from '@/lib/useBackToClose';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
import { usePhoneView } from '@/hooks/usePhoneView';
import PhoneView from './PhoneView';

export interface ModalProps {
    /** Whether the modal is rendered. When false, nothing is mounted. */
    open: boolean;
    /** Called on backdrop click, Escape and the back gesture (unless `closable` is false). */
    onClose: () => void;
    children: React.ReactNode;
    /** Guards backdrop-click, Escape and back, for example while submitting. Defaults to true. */
    closable?: boolean;
    /** Dialog role. Defaults to "dialog"; ConfirmModal uses "alertdialog". */
    role?: 'dialog' | 'alertdialog';
    /** Maps to aria-labelledby on the dialog. */
    labelledBy?: string;
    /** Tailwind classes for the outer fixed positioning/backdrop container. */
    containerClassName?: string;
    /** Tailwind classes for the panel that holds `children`. */
    panelClassName?: string;
    /**
     * When true, a separate absolute backdrop element is rendered behind the panel
     * (used by call sites that blur the backdrop independently of the container).
     * When false, the container itself carries the backdrop styling.
     */
    withBackdropElement?: boolean;
    /** Extra classes for the standalone backdrop element (only when withBackdropElement). */
    backdropClassName?: string;
    /** Opens as a full-screen view on phones, for modals with text fields. See usePhoneView. */
    phoneView?: boolean;
    /** Tailwind classes for the box that holds `children` in the phone view. */
    phoneViewClassName?: string;
}

/**
 * Centered dialog shell. Handles the fixed backdrop, close-on-backdrop-click,
 * Escape-to-close, dialog ARIA attributes, and body scroll lock while open.
 *
 * Layout is intentionally driven by `containerClassName`/`panelClassName` so each
 * call site keeps its exact look; this component only owns the shared behavior.
 */
const Modal: React.FC<ModalProps> = ({
    open,
    onClose,
    children,
    closable = true,
    role = 'dialog',
    labelledBy,
    containerClassName = '',
    panelClassName = '',
    withBackdropElement = false,
    backdropClassName = '',
    phoneView = false,
    phoneViewClassName = 'px-5 py-6',
}) => {
    useEscapeKey(open && closable, onClose);
    useBackToClose(open, onClose, closable);
    const asView = usePhoneView(open && phoneView);
    useBodyScrollLock(open && !asView);

    if (!open) return null;

    if (asView) {
        return (
            <PhoneView role={role} labelledBy={labelledBy}>
                <div className={phoneViewClassName}>{children}</div>
            </PhoneView>
        );
    }

    const handleBackdrop = () => { if (closable) onClose(); };

    // On the body, so it also shows over a phone view, which hides the app it was opened from.
    return createPortal(
        <div
            role={role}
            aria-modal="true"
            aria-labelledby={labelledBy}
            className={containerClassName}
        >
            {withBackdropElement ? (
                <div className={backdropClassName} aria-hidden onClick={handleBackdrop} />
            ) : (
                <div className="absolute inset-0" aria-hidden onClick={handleBackdrop} />
            )}
            <div className={panelClassName}>
                {children}
            </div>
        </div>,
        document.body,
    );
};

export default Modal;
