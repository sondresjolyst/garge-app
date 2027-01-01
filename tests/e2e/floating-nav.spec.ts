import { test, expect } from '@playwright/test'
import { mockSession, regularUser } from './helpers/auth'

const ITEMS = ['Devices', 'Electricity', 'Auto', 'Shop', 'Profile']

// 160 and 195 px are 320 and 390 px phones at 200% page zoom, which is how Safari and Chrome on Android enlarge text.
for (const width of [160, 195, 320, 390]) {
    for (const textSize of [100, 200]) {
        for (const signedIn of [false, true]) {
            test.describe(`floating nav at ${width} px and ${textSize}% text, ${signedIn ? 'signed in' : 'signed out'}`, () => {
                // Phones draw scrollbars over the page, so the whole width is available.
                test.use({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true })

                test('keeps every item on screen and selectable', async ({ page }) => {
                    await page.addInitScript(size => {
                        new MutationObserver((_, observer) => {
                            if (!document.documentElement) return
                            document.documentElement.style.fontSize = `${size}%`
                            observer.disconnect()
                        }).observe(document, { childList: true })
                    }, textSize)
                    if (signedIn) await mockSession(page, regularUser)
                    await page.goto('/shop')
                    const nav = page.locator('nav').filter({ has: page.getByRole('link', { name: 'Electricity' }) })
                    await expect(nav).toBeVisible()

                    const minWidth = width >= 320 ? 44 : 24
                    for (const name of ITEMS) {
                        const link = nav.getByRole('link', { name, exact: true })
                        await expect(link).toHaveCount(1)
                        const box = await link.evaluate(element => element.getBoundingClientRect().toJSON())
                        expect(box.left, name).toBeGreaterThanOrEqual(0)
                        expect(box.right, name).toBeLessThanOrEqual(width)
                        expect(box.width, name).toBeGreaterThanOrEqual(minWidth)
                        expect(box.height, name).toBeGreaterThanOrEqual(44)
                        // The error toast for the missing API slides in over the nav for a moment.
                        await expect.poll(() => link.evaluate(element => {
                            const box = element.getBoundingClientRect()
                            const hit = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2)
                            return !!hit && element.contains(hit)
                        }), name).toBe(true)
                    }
                })
            })
        }
    }
}
