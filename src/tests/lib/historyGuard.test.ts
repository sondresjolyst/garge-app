import { describe, it, expect, vi } from 'vitest'
import { guardHistory } from '@/lib/historyGuard'

/** A window on garge's home page, with history calls and page loads recorded. */
function fakeWindow() {
    const pushState = vi.fn()
    const replaceState = vi.fn()
    const location = { href: 'https://www.garge.no/', origin: 'https://www.garge.no', assign: vi.fn(), replace: vi.fn() }
    const win = { history: { pushState, replaceState } as unknown as History, location: location as unknown as Location }
    return { win, pushState, replaceState, location }
}

describe('guardHistory', () => {
    it.each(['/login?callbackUrl=%2Fprofile', '/reset-password?code=abc', '/profile/orders/42', '/?code=abc'])(
        'loads %s as a full page instead of a client navigation',
        url => {
            const { win, pushState, location } = fakeWindow()
            guardHistory(win)

            win.history.pushState({}, '', url)

            expect(pushState).not.toHaveBeenCalled()
            expect(location.assign).toHaveBeenCalledWith(new URL(url, 'https://www.garge.no').href)
        },
    )

    it('replaces the page with a full load for a replaceState off the allowlist', () => {
        const { win, replaceState, location } = fakeWindow()
        guardHistory(win)

        win.history.replaceState({}, '', '/login')

        expect(replaceState).not.toHaveBeenCalled()
        expect(location.replace).toHaveBeenCalledWith('https://www.garge.no/login')
    })

    it.each(['/contact', '/?utm_source=meta', 'https://www.garge.no/privacy'])('keeps the client navigation to %s', url => {
        const { win, pushState, location } = fakeWindow()
        guardHistory(win)

        win.history.pushState({ tree: 1 }, '', url)

        expect(pushState).toHaveBeenCalledWith({ tree: 1 }, '', url)
        expect(location.assign).not.toHaveBeenCalled()
    })

    it('keeps a state update that leaves the address alone', () => {
        const { win, replaceState } = fakeWindow()
        guardHistory(win)

        win.history.replaceState({ tree: 2 }, '')

        expect(replaceState).toHaveBeenCalledWith({ tree: 2 }, '', undefined)
    })
})
