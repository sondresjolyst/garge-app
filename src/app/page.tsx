"use client"

import { ProtectedGate, useSessionGate } from '@sjolystinnovation/app-kit/session/react';
import DeviceDashboard from './DeviceDashboard';
import MarketingPage from './MarketingPage';
import LoadingDots from '@/components/LoadingDots';
import SessionGuard from '@/components/SessionGuard';

export default function HomePage() {
    const { status, checking, recovering } = useSessionGate();
    // A failed session read also reports signed out, such as on a phone that wakes or an app that
    // starts with no network. The server confirms it before the marketing page replaces anything.
    if (status === 'unauthenticated' && !recovering) {
        return checking ? <LoadingDots height="h-64" /> : <MarketingPage />;
    }
    if (status === 'loading') return <LoadingDots height="h-64" />;
    // A session that has ended still reads as authenticated, so the dashboard is gated like a protected page.
    return (
        <>
            <ProtectedGate loginHref="/login" fallback={<LoadingDots height="h-64" />}>
                <DeviceDashboard />
            </ProtectedGate>
            <SessionGuard />
        </>
    );
}
