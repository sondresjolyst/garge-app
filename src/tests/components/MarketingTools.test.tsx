import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'

const nav = vi.hoisted(() => ({ pathname: '/', search: '' }))
const clear = vi.hoisted(() => ({ meta: vi.fn(), tikTok: vi.fn(), analytics: vi.fn() }))
const choice = vi.hoisted(() => ({ marketing: false }))
const guardHistory = vi.hoisted(() => vi.fn())

vi.mock('@/lib/historyGuard', () => ({ guardHistory }))

vi.mock('next/navigation', () => ({
    usePathname: () => nav.pathname,
    useSearchParams: () => new URLSearchParams(nav.search),
}))
vi.mock('@sjolystinnovation/app-kit/consent', async original => ({
    ...(await original<typeof import('@sjolystinnovation/app-kit/consent')>()),
    MetaPixel: (p: { pixelId: string; noticeVersion?: string; autoConfig?: boolean }) =>
        <i data-testid="tool">meta {p.pixelId} {p.noticeVersion} {String(p.autoConfig)}</i>,
    TikTokPixel: (p: { pixelId: string }) => <i data-testid="tool">tiktok {p.pixelId}</i>,
    GoogleAnalytics: (p: { measurementId: string }) => <i data-testid="tool">ga {p.measurementId}</i>,
    clearPixelCookies: clear.meta,
    clearTikTokPixelCookies: clear.tikTok,
    clearGoogleAnalyticsCookies: clear.analytics,
    useConsent: () => ({ ready: true, record: null, marketing: choice.marketing, reopened: false }),
}))

import MarketingTools from '@/components/MarketingTools'
import type { MarketingConfig } from '@/services/marketingService'

const ALL: MarketingConfig = { metaPixelId: '123456789012345', tikTokPixelId: 'C4A1B2C3D4E5F6G7H8I9', googleAnalyticsId: 'G-ABC123DEF4' }
const NONE: MarketingConfig = { metaPixelId: null, tikTokPixelId: null, googleAnalyticsId: null }
const consent = { noticeVersion: '2026-12-meta-tiktok-ga' }

const tools = () => screen.queryAllByTestId('tool').map(t => t.textContent)
const go = (url: string) => {
    const [pathname, search = ''] = url.split('?')
    nav.pathname = pathname
    nav.search = search
}

beforeEach(() => {
    vi.clearAllMocks()
    choice.marketing = false
    go('/')
})

describe('MarketingTools', () => {
    it.each(['/', '/contact', '/cookies', '/privacy', '/terms', '/en/help', '/no/help', '/?utm_source=meta&fbclid=abc', '/?ttclid=x&gclid=y'])(
        'runs every configured tool on %s, with no automatic Meta events',
        url => {
            go(url)
            render(<MarketingTools config={ALL} consent={consent} />)

            expect(tools()).toEqual(['meta 123456789012345 2026-12-meta-tiktok-ga undefined', 'tiktok C4A1B2C3D4E5F6G7H8I9', 'ga G-ABC123DEF4'])
        },
    )

    it.each([
        '/reset-password?code=abc&email=ada%40garge.no',
        '/login?callbackUrl=%2Fprofile',
        '/register',
        '/admin',
        '/profile/orders/42',
        '/shop/return?reference=x',
        '/profile/billing/return',
        '/help',
        '/?code=abc',
    ])('runs no tool on %s', url => {
        go(url)
        render(<MarketingTools config={ALL} consent={consent} />)

        expect(tools()).toEqual([])
    })

    it('makes leaving the public pages a full page load once the visitor accepts', () => {
        choice.marketing = true
        render(<MarketingTools config={ALL} consent={consent} />)

        expect(guardHistory).toHaveBeenCalled()
    })

    it.each([
        ['before the visitor accepts', '/', ALL, false],
        ['on a page off the allowlist', '/login', ALL, true],
        ['with no tool configured', '/', NONE, true],
    ] as const)('leaves client navigation alone %s', (_, url, config, marketing) => {
        choice.marketing = marketing
        go(url)
        render(<MarketingTools config={config} consent={consent} />)

        expect(guardHistory).not.toHaveBeenCalled()
    })

    it('runs only the configured tools and removes the cookies of the others', () => {
        render(<MarketingTools config={{ ...NONE, tikTokPixelId: ALL.tikTokPixelId }} consent={consent} />)

        expect(tools()).toEqual(['tiktok C4A1B2C3D4E5F6G7H8I9'])
        expect(clear.meta).toHaveBeenCalled()
        expect(clear.analytics).toHaveBeenCalled()
        expect(clear.tikTok).not.toHaveBeenCalled()
    })

    it('removes the cookies of every tool when none is configured, on any page', () => {
        go('/profile')
        render(<MarketingTools config={NONE} consent={{ noticeVersion: '2026-12' }} />)

        expect(clear.meta).toHaveBeenCalled()
        expect(clear.tikTok).toHaveBeenCalled()
        expect(clear.analytics).toHaveBeenCalled()
    })

    it('keeps the cookies of every configured tool', () => {
        render(<MarketingTools config={ALL} consent={consent} />)

        expect(clear.meta).not.toHaveBeenCalled()
        expect(clear.tikTok).not.toHaveBeenCalled()
        expect(clear.analytics).not.toHaveBeenCalled()
    })
})
