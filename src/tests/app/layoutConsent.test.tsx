import { describe, it, expect, vi, beforeEach } from 'vitest'
import { isValidElement, type ReactElement, type ReactNode } from 'react'
import { ConsentBanner, GoogleAnalytics, MetaPixel, TikTokPixel } from '@sjolystinnovation/app-kit/consent'
import Layout from '@/app/layout'
import Footer from '@/app/footer'
import InstallPrompt from '@/components/InstallPrompt'
import { publicGetOptional } from '@/lib/publicApi'
import { getMarketingConfig } from '@/lib/marketing'
import { consentBannerStrings, consentOptions } from '@/lib/consent'

vi.mock('next/font/google', () => ({ JetBrains_Mono: () => ({ variable: '' }) }))
vi.mock('@/lib/publicApi', () => ({ publicGetOptional: vi.fn() }))

const get = vi.mocked(publicGetOptional)

/** Answers the layout's reads: no branding, and the given marketing config. */
const answer = (marketing: unknown) =>
    get.mockImplementation(path => Promise.resolve(path === '/marketing/config' ? marketing : null) as never)

/** Every element of `type` in the tree the layout returns, without rendering it. */
function find(node: ReactNode, type: unknown): ReactElement<Record<string, unknown>>[] {
    if (Array.isArray(node)) return node.flatMap(child => find(child, type))
    if (!isValidElement<{ children?: ReactNode }>(node)) return []
    const own = node.type === type ? [node as ReactElement<Record<string, unknown>>] : []
    return [...own, ...find(node.props.children, type)]
}

const layout = () => Layout({ children: <p>page</p> })

beforeEach(() => get.mockReset())

const META = '123456789012345'
const TIKTOK = 'C4A1B2C3D4E5F6G7H8I9'
const GA = 'G-ABC123DEF4'
const NONE = { metaPixelId: null, tikTokPixelId: null, googleAnalyticsId: null }

describe('the consent banner in the layout', () => {
    it.each([
        ['no IDs', NONE],
        ['an API without the endpoint', null],
        ['IDs that are not valid', { metaPixelId: '12ab<script>', tikTokPixelId: 'abc<script>', googleAnalyticsId: 'UA-12345678' }],
    ])('renders no banner, no tool and no settings link with %s', async (_, config) => {
        answer(config)
        const tree = await layout()

        expect(find(tree, ConsentBanner)).toEqual([])
        expect(find(tree, MetaPixel)).toEqual([])
        expect(find(tree, TikTokPixel)).toEqual([])
        expect(find(tree, GoogleAnalytics)).toEqual([])
        expect(find(tree, Footer).map(f => f.props.consentSettings)).toEqual([false])
        expect(find(tree, InstallPrompt).map(p => p.props.consent)).toEqual([undefined])
    })

    it('reads the config with the marketing tag, so an admin save reaches every page', async () => {
        answer(NONE)
        await layout()

        expect(get).toHaveBeenCalledWith('/marketing/config', { tags: ['marketing'] })
    })

    it('renders the banner, only the Meta Pixel and the settings link with only a Meta ID', async () => {
        answer({ ...NONE, metaPixelId: META })
        const tree = await layout()

        const consent = { noticeVersion: '2026-12-meta' }
        expect(find(tree, ConsentBanner).map(b => b.props)).toEqual([{
            ...consent,
            enabled: true,
            cookiesHref: '/cookies',
            logEndpoint: 'http://api.test/api/consent',
            strings: consentBannerStrings({ ...NONE, metaPixelId: META }),
            className: 'static! p-0! w-full',
        }])
        expect(find(tree, MetaPixel).map(p => p.props)).toEqual([{ ...consent, pixelId: META, autoConfig: true }])
        expect(find(tree, TikTokPixel)).toEqual([])
        expect(find(tree, GoogleAnalytics)).toEqual([])
        expect(find(tree, Footer).map(f => f.props.consentSettings)).toEqual([true])
        expect(find(tree, InstallPrompt).map(p => p.props.consent)).toEqual([consent])
    })

    it('renders the banner and only the TikTok Pixel with only a TikTok ID', async () => {
        answer({ ...NONE, tikTokPixelId: TIKTOK })
        const tree = await layout()

        expect(find(tree, ConsentBanner)).toHaveLength(1)
        expect(find(tree, MetaPixel)).toEqual([])
        expect(find(tree, TikTokPixel).map(p => p.props)).toEqual([{ noticeVersion: '2026-12-tiktok', pixelId: TIKTOK }])
        expect(find(tree, GoogleAnalytics)).toEqual([])
        expect(find(tree, Footer).map(f => f.props.consentSettings)).toEqual([true])
    })

    it('renders the banner and only Google Analytics with only a Google Analytics ID', async () => {
        answer({ ...NONE, googleAnalyticsId: GA })
        const tree = await layout()

        expect(find(tree, ConsentBanner)).toHaveLength(1)
        expect(find(tree, MetaPixel)).toEqual([])
        expect(find(tree, TikTokPixel)).toEqual([])
        expect(find(tree, GoogleAnalytics).map(g => g.props)).toEqual([{ noticeVersion: '2026-12-ga', measurementId: GA }])
        expect(find(tree, Footer).map(f => f.props.consentSettings)).toEqual([true])
    })

    it('renders one banner and all three tools with all three IDs', async () => {
        answer({ metaPixelId: META, tikTokPixelId: TIKTOK, googleAnalyticsId: GA })
        const tree = await layout()

        expect(find(tree, ConsentBanner)).toHaveLength(1)
        expect(find(tree, MetaPixel).map(p => p.props.pixelId)).toEqual([META])
        expect(find(tree, TikTokPixel).map(p => p.props.pixelId)).toEqual([TIKTOK])
        expect(find(tree, GoogleAnalytics).map(g => g.props.measurementId)).toEqual([GA])
    })
})

describe('consentOptions', () => {
    it('gives each set of tools its own notice version, so adding a tool asks every visitor again', () => {
        expect(consentOptions({ ...NONE, metaPixelId: META })).toEqual({ noticeVersion: '2026-12-meta' })
        expect(consentOptions({ ...NONE, metaPixelId: META, googleAnalyticsId: GA })).toEqual({ noticeVersion: '2026-12-meta-ga' })
        expect(consentOptions({ metaPixelId: META, tikTokPixelId: TIKTOK, googleAnalyticsId: GA })).toEqual({ noticeVersion: '2026-12-meta-tiktok-ga' })
    })
})

describe('consentBannerStrings', () => {
    it('names only the Meta Pixel when it is the only tool', () => {
        expect(consentBannerStrings({ ...NONE, metaPixelId: META })).toEqual({
            title: 'Cookies for marketing',
            body:
                "We would like to use Meta Pixel to measure our ads and show you ads on Meta's services. " +
                'It sets cookies and sends Meta information about your visit. It loads only after you accept. ' +
                'Your choice is saved in this browser and logged under a random ID, and you can change it at any time under Cookie settings.',
        })
    })

    it('names only Google Analytics, as statistics, when it is the only tool', () => {
        expect(consentBannerStrings({ ...NONE, googleAnalyticsId: GA })).toEqual({
            title: 'Cookies for statistics',
            body:
                'We would like to use Google Analytics to see how the site is used. ' +
                'It sets cookies and sends Google information about your visit. It loads only after you accept. ' +
                'Your choice is saved in this browser and logged under a random ID, and you can change it at any time under Cookie settings.',
        })
    })

    it('names all three tools and both purposes when all are set', () => {
        expect(consentBannerStrings({ metaPixelId: META, tikTokPixelId: TIKTOK, googleAnalyticsId: GA })).toEqual({
            title: 'Cookies for marketing and statistics',
            body:
                "We would like to use Meta Pixel, TikTok Pixel and Google Analytics to measure our ads and show you ads on Meta's services and TikTok, and to see how the site is used. " +
                'They set cookies and send Meta, TikTok and Google information about your visit. They load only after you accept. ' +
                'Your choice is saved in this browser and logged under a random ID, and you can change it at any time under Cookie settings.',
        })
    })

    it('leaves out the tools that are not set', () => {
        const { body } = consentBannerStrings({ ...NONE, tikTokPixelId: TIKTOK })

        expect(body).toContain('TikTok Pixel')
        expect(body).not.toContain('Meta')
        expect(body).not.toContain('Google')
    })
})

describe('getMarketingConfig', () => {
    it.each([
        [{ metaPixelId: META, tikTokPixelId: TIKTOK, googleAnalyticsId: GA }, { metaPixelId: META, tikTokPixelId: TIKTOK, googleAnalyticsId: GA }],
        [null, NONE],
        [{ metaPixelId: META }, { ...NONE, metaPixelId: META }],
        [{ metaPixelId: '12ab<script>' }, NONE],
        [{ metaPixelId: 123456789 }, NONE],
        [{ tikTokPixelId: 'c4a1b2c3d4e5f6g7h8i9' }, NONE],
        [{ tikTokPixelId: 'abc<script>' }, NONE],
        [{ googleAnalyticsId: 'g-abc123def4' }, NONE],
        [{ googleAnalyticsId: 'G-ABC123DEF4"><script>' }, NONE],
    ])('gives each valid ID or null for %j', async (config, expected) => {
        answer(config)

        await expect(getMarketingConfig()).resolves.toEqual(expected)
    })
})
