"use client"

import { ProtectedGate, useSessionGate } from '@sjolystinnovation/app-kit/session/react';
import DeviceDashboard from './DeviceDashboard';
import MarketingPage from './MarketingPage';
import LoadingDots from '@/components/LoadingDots';
import SessionGuard from '@/components/SessionGuard';

export default function HomePage() {
    const { status, recovering } = useSessionGate();
    if (status === 'loading') return <LoadingDots height="h-64" />;
    // A failed session read also reports signed out. The dashboard stays until the server confirms it.
    if (status === 'unauthenticated' && !recovering) return <MarketingPage />;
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
