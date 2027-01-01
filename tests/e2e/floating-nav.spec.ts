import { test, expect } from '@playwright/test'

const ITEMS = ['Devices', 'Electricity', 'Auto', 'Shop', 'Profile']

for (const width of [320, 390]) {
    for (const textSize of [100, 200]) {
        test.describe(`floating nav at ${width} px and ${textSize}% text`, () => {
            test.use({ viewport: { width, height: 844 } })

            test('keeps every item on screen with a 44 px target', async ({ page }) => {
                await page.goto('/shop')
                await page.evaluate(size => { document.documentElement.style.fontSize = `${size}%` }, textSize)
                const nav = page.locator('nav').filter({ has: page.getByRole('link', { name: 'Electricity' }) })
                await expect.poll(async () => {
                    const box = await nav.boundingBox()
                    return !!box && box.x >= 0 && box.x + box.width <= width
                }).toBe(true)

                for (const name of ITEMS) {
                    const link = nav.getByRole('link', { name, exact: true })
                    await expect(link).toHaveCount(1)
                    const box = await link.boundingBox()
                    expect(box, name).not.toBeNull()
                    expect(box!.x, name).toBeGreaterThanOrEqual(0)
                    expect(box!.x + box!.width, name).toBeLessThanOrEqual(width)
                    expect(box!.width, name).toBeGreaterThanOrEqual(44)
                    expect(box!.height, name).toBeGreaterThanOrEqual(44)
                }
            })
        })
    }
}
