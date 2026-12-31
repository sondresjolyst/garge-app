import React, { Suspense } from 'react';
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
import { ConsentBanner } from '@sjolystinnovation/app-kit/consent';
import MarketingTools from '@/components/MarketingTools';
import { getMarketingConfig } from '@/lib/marketing';
import { CONSENT_LOG_ENDPOINT, consentBannerStrings, consentOptions } from '@/lib/consent';

const jetMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono', display: 'swap' });

/**
 * The banner sits in the notices above the floating nav instead of over it, so the nav, the cart button and the
 * install prompt stay clear of it and it hides with the app behind a full screen form. On a short screen or with
 * large text it scrolls inside itself, so it never reaches under the header.
 */
const CONSENT_BANNER_FRAME = 'pointer-events-auto w-full max-w-2xl max-h-[calc(100dvh-11rem)] overflow-y-auto overscroll-contain rounded-dialog empty:hidden';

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
                            <div className={CONSENT_BANNER_FRAME}>
                                <ConsentBanner
                                    {...consent}
                                    enabled
                                    placement="inline"
                                    cookiesHref="/cookies"
                                    logEndpoint={CONSENT_LOG_ENDPOINT}
                                    strings={consentBannerStrings(marketingConfig)}
                                />
                            </div>
                        )}
                        <InstallPrompt consent={marketing ? consent : undefined} />
                    </BottomNotices>
                    <Suspense fallback={null}>
                        <MarketingTools config={marketingConfig} consent={consent} />
                    </Suspense>
                    <ZoomLock />
                    <Toaster position="bottom-center" theme="dark" richColors offset={{ bottom: TOAST_BOTTOM }} mobileOffset={{ bottom: TOAST_BOTTOM }} />
                </SessionProviderWrapper>
            </body>
        </html>
    );
};
