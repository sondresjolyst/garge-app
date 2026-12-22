"use client";

import React, { Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { ProtectedGate } from '@sjolystinnovation/app-kit/session/react';
import LoadingDots from '@/components/LoadingDots';
import SessionGuard from '@/components/SessionGuard';

// A signed-out visitor goes to sign in and comes back to this page, query included.
function Gate({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const search = useSearchParams().toString();
    const back = search ? `${pathname}?${search}` : pathname;
    return (
        <ProtectedGate loginHref={`/login?callbackUrl=${encodeURIComponent(back)}`} fallback={<LoadingDots height="h-64" />}>
            {children}
        </ProtectedGate>
    );
}

export default function ProtectedLayout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <Suspense fallback={<LoadingDots height="h-64" />}>
                <Gate>{children}</Gate>
            </Suspense>
            <SessionGuard />
        </>
    );
}
