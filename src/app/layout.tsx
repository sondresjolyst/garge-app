import React from 'react';
import './globals.css';
import FloatingNav from './FloatingNav';
import Content from './content';
import Navbar from './navbar';
import Footer from './footer';
import SessionProviderWrapper from './SessionProviderWrapper';
import BottomNotices from '@/components/BottomNotices';
import InstallPrompt from '@/components/InstallPrompt';
import ZoomLock from '@/components/ZoomLock';
import type { Metadata, Viewport } from "next";
import Script from 'next/script';
import { Toaster } from 'sonner';
import { JetBrains_Mono } from 'next/font/google';
import { publicGetOptional } from '@/lib/publicApi';
import type { Branding } from '@/services/brandingService';
import { REVALIDATE_TARGETS } from '@/lib/cacheTags';
import { ConsentBanner, GoogleAnalytics, MetaPixel, TikTokPixel } from '@sjolystinnovation/app-kit/consent';
import { getMarketingConfig } from '@/lib/marketing';
import { CONSENT_LOG_ENDPOINT, consentBannerStrings, consentOptions } from '@/lib/consent';

const jetMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' });

/**
 * The banner sits in the notices above the floating nav instead of over it, so the nav, the cart button and the
 * install prompt stay clear of it and it hides with the app behind a full screen form.
 */
const CONSENT_BANNER_PLACEMENT = 'static! p-0! w-full';

/** Toasts sit above the floating nav and any notice above it. */
const TOAST_BOTTOM = 'calc(6rem + var(--bottom-notices-height, 0px))';

export const metadata: Metadata = {
    title: 'Garge',
    description: 'Smart garage system',
    manifest: '/manifest.json',
}

// Zoom is off on phones and tablets. maximum-scale=1 also stops iOS zooming in on a focused input.
export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default async function Layout({
    children,
}: {
    children: React.ReactNode
}) {
    // Starts the branding provider with the uploaded logo, so the first render shows it. Without the API the bundled logo shows.
    const [branding, marketingConfig] = await Promise.all([
        publicGetOptional<Branding>('/branding', { tags: [REVALIDATE_TARGETS.branding] }),
        getMarketingConfig(),
    ]);
    const { metaPixelId, tikTokPixelId, googleAnalyticsId } = marketingConfig;
    // Without a marketing tool there is nothing to consent to, so no banner and no cookie settings link.
    const marketing = metaPixelId !== null || tikTokPixelId !== null || googleAnalyticsId !== null;
    const consent = consentOptions(marketingConfig);
    return (
        <html lang="en" className="dark">
            <Script src='/register-sw.js' />
            <body className={`bg-gray-900 text-gray-200 font-sans ${jetMono.variable}`}>
                <SessionProviderWrapper initialBranding={branding ?? undefined}>
                    <div data-app-shell className="min-h-screen flex flex-col">
                        <Navbar />
                        <main className="flex-1 pb-28">
                            <Content>{children}</Content>
                        </main>
                        <Footer consentSettings={marketing} />
                        <FloatingNav />
                    </div>
                    <BottomNotices>
                        {marketing && (
                            <ConsentBanner
                                {...consent}
                                enabled
                                cookiesHref="/cookies"
                                logEndpoint={CONSENT_LOG_ENDPOINT}
                                strings={consentBannerStrings(marketingConfig)}
                                className={CONSENT_BANNER_PLACEMENT}
                            />
                        )}
                        <InstallPrompt consent={marketing ? consent : undefined} />
                    </BottomNotices>
                    {marketing && (
                        <>
                            {/* autoConfig leaves Meta's automatic events on, such as button clicks. */}
                            {metaPixelId && <MetaPixel {...consent} pixelId={metaPixelId} autoConfig />}
                            {tikTokPixelId && <TikTokPixel {...consent} pixelId={tikTokPixelId} />}
                            {/* It sends its own page views, also on client navigations, so the app sends none. */}
                            {googleAnalyticsId && <GoogleAnalytics {...consent} measurementId={googleAnalyticsId} />}
                        </>
                    )}
                    <ZoomLock />
                    <Toaster position="bottom-center" theme="dark" richColors offset={{ bottom: TOAST_BOTTOM }} mobileOffset={{ bottom: TOAST_BOTTOM }} />
                </SessionProviderWrapper>
            </body>
        </html>
    );
};
