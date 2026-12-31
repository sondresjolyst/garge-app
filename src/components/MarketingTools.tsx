'use client';

import { useEffect } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
    GoogleAnalytics,
    MetaPixel,
    TikTokPixel,
    clearGoogleAnalyticsCookies,
    clearPixelCookies,
    clearTikTokPixelCookies,
    useConsent,
    type ConsentOptions,
} from '@sjolystinnovation/app-kit/consent';
import type { MarketingConfig } from '@/services/marketingService';
import { isTrackedPage } from '@/lib/marketingPages';
import { guardHistory } from '@/lib/historyGuard';

/**
 * The marketing tools, on the public pages only. Once the visitor accepts, leaving those pages is a full page load,
 * so no tool sees the next address. A tool the admin turned off gets its cookies removed, since the visitor has no
 * other way to clear them.
 */
export default function MarketingTools({ config, consent }: { config: MarketingConfig; consent: ConsentOptions }) {
    const { metaPixelId, tikTokPixelId, googleAnalyticsId } = config;
    const tracked = isTrackedPage(usePathname(), useSearchParams());
    const { marketing } = useConsent(consent);
    const anyTool = metaPixelId !== null || tikTokPixelId !== null || googleAnalyticsId !== null;

    useEffect(() => {
        if (tracked && marketing && anyTool) guardHistory();
    }, [tracked, marketing, anyTool]);

    useEffect(() => {
        if (metaPixelId === null) clearPixelCookies();
        if (tikTokPixelId === null) clearTikTokPixelCookies();
        if (googleAnalyticsId === null) clearGoogleAnalyticsCookies();
    }, [metaPixelId, tikTokPixelId, googleAnalyticsId]);

    if (!tracked) return null;
    return (
        <>
            {metaPixelId && <MetaPixel {...consent} pixelId={metaPixelId} />}
            {tikTokPixelId && <TikTokPixel {...consent} pixelId={tikTokPixelId} />}
            {/* It sends its own page views, also on client navigations, so the app sends none. */}
            {googleAnalyticsId && <GoogleAnalytics {...consent} measurementId={googleAnalyticsId} />}
        </>
    );
}
