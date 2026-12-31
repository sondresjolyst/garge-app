import { requireEnv } from '@sjolystinnovation/app-kit';
import type { ConsentBannerStrings, ConsentOptions } from '@sjolystinnovation/app-kit/consent';
import type { MarketingConfig } from '@/services/marketingService';

/** Change it when the cookie page changes what the visitor agrees to, so every visitor is asked again. */
const NOTICE_DATE = '2026-12';

interface Tool {
    id: keyof MarketingConfig;
    slug: string;
    name: string;
    company: string;
    /** Where the tool shows ads, or null for a tool that only counts visits. */
    adsOn: string | null;
}

const TOOLS: Tool[] = [
    { id: 'metaPixelId', slug: 'meta', name: 'Meta Pixel', company: 'Meta', adsOn: "Meta's services" },
    { id: 'tikTokPixelId', slug: 'tiktok', name: 'TikTok Pixel', company: 'TikTok', adsOn: 'TikTok' },
    { id: 'googleAnalyticsId', slug: 'ga', name: 'Google Analytics', company: 'Google', adsOn: null },
];

const configured = (config: MarketingConfig) => TOOLS.filter(tool => config[tool.id] !== null);

/**
 * The tools the site loads. None yet, so a saved ID shows no banner and loads nothing. A tool goes here once the
 * site loads it, and the banner then asks about it.
 */
export const LOADED_TOOLS: readonly (keyof MarketingConfig)[] = [];

/** Whether the site loads a tool that needs consent, which is when the banner and the cookie settings link show. */
export const hasLoadedTool = (config: MarketingConfig) => LOADED_TOOLS.some(id => config[id] !== null);

/** "a", "a and b", "a, b and c". */
const list = (items: string[]) => items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;

/**
 * The rules a stored choice must meet, passed to the banner, the tools and the install prompt. The notice version
 * names the configured tools, so a visitor who chose before a tool was added or removed is asked again.
 */
export function consentOptions(config: MarketingConfig): ConsentOptions {
    return { noticeVersion: [NOTICE_DATE, ...configured(config).map(tool => tool.slug)].join('-') };
}

/** The banner text, naming only the configured tools. */
export function consentBannerStrings(config: MarketingConfig): Partial<ConsentBannerStrings> {
    const tools = configured(config);
    const adPlaces = tools.flatMap(tool => tool.adsOn === null ? [] : [tool.adsOn]);
    const statistics = tools.some(tool => tool.adsOn === null);
    const purposes = [
        ...(adPlaces.length > 0 ? [`measure our ads and show you ads on ${list(adPlaces)}`] : []),
        ...(statistics ? ['see how the site is used'] : []),
    ];
    const one = tools.length === 1;
    const title = adPlaces.length > 0 && statistics ? 'Cookies for marketing and statistics'
        : statistics ? 'Cookies for statistics'
            : 'Cookies for marketing';
    return {
        title,
        body:
            `We would like to use ${list(tools.map(tool => tool.name))} to ${purposes.join(', and to ')}. ` +
            `${one ? 'It sets' : 'They set'} cookies and ${one ? 'sends' : 'send'} ${list(tools.map(tool => tool.company))} the pages you visit, your IP address and details about your device and browser. ` +
            `${one ? 'It loads' : 'They load'} only after you accept. Your choice is saved in this browser and logged under a random ID, and you can change it at any time under Cookie settings.`,
    };
}

/** The API's consent log. The banner posts every choice there, with the random consent ID and the notice version. */
export const CONSENT_LOG_ENDPOINT = `${requireEnv('NEXT_PUBLIC_API_URL', process.env.NEXT_PUBLIC_API_URL)}/consent`;
