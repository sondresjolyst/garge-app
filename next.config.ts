import { defineAppConfig } from '@sjolystinnovation/app-kit/next-config';

/** The TikTok Pixel's hosts, from TikTok's CSP guide. */
const TIKTOK = ['https://analytics.tiktok.com', 'https://analytics-ipv6.tiktokw.us', 'https://ads.tiktok.com'];

/**
 * Google Analytics without Ads features, from Google's CSP guide. The guide's connect-src has *.google.com, which
 * gtag.js narrows to the regional collection hosts on analytics.google.com and the www.google.com geo lookup.
 */
const GOOGLE_TAG = 'https://www.googletagmanager.com';
const GOOGLE_ANALYTICS = 'https://*.google-analytics.com';
const GOOGLE_COLLECT = ['https://analytics.google.com', 'https://*.analytics.google.com', 'https://www.google.com'];

/**
 * Meta publishes no CSP host list. fbevents.js sends to www.facebook.com, and when an event is too large for a
 * request it posts a hidden form there into a hidden iframe, which needs form-action and frame-src.
 */
const META_PIXEL = 'https://www.facebook.com';

export default defineAppConfig({
    apiUrl: process.env.NEXT_PUBLIC_API_URL,
    dev: process.env.NODE_ENV !== 'production',
    // SignalR connects over a WebSocket to the API.
    websocket: true,
    // The Meta Pixel, the TikTok Pixel and Google Analytics, loaded only after the visitor accepts marketing cookies.
    scriptSrc: ['https://connect.facebook.net', ...TIKTOK, GOOGLE_TAG],
    imgSrc: [META_PIXEL, ...TIKTOK, GOOGLE_TAG, GOOGLE_ANALYTICS],
    connectSrc: [META_PIXEL, 'https://connect.facebook.net', ...TIKTOK, GOOGLE_TAG, GOOGLE_ANALYTICS, ...GOOGLE_COLLECT],
    // Inside the TikTok app, the pixel's bridge talks to the app through an iframe on the bytedance: scheme.
    frameSrc: ['bytedance:', META_PIXEL],
    formAction: [META_PIXEL],
});
