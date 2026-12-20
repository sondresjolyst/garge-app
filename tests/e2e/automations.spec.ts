import { test, expect, Page } from '@playwright/test'
import { mockSession, mockApi, regularUser } from './helpers/auth'

const SHOTS = process.env.E2E_SHOTS_DIR

const sensors = [
    { id: 7, name: 'garge_a1b2c3d4e5f6_voltage', customName: 'Bike battery', defaultName: 'Voltage', type: 'voltage', role: 'owner', registrationCode: 'A1B2', parentName: 'garge_a1b2c3d4e5f6' },
    { id: 9, name: 'garge_0f0e0d0c0b0a_temperature', customName: 'Garage temperature', defaultName: 'Temperature', type: 'temperature', role: 'owner', registrationCode: 'C3D4', parentName: 'garge_0f0e0d0c0b0a', suspended: true },
]
const switches = [
    { id: 11, name: 'garge_a1b2c3d4e5f6_switch', customName: 'Charger', type: 'relay' },
    { id: 12, name: 'garge_0f0e0d0c0b0a_switch', customName: 'Heater', type: 'relay' },
]

const rule = (id: number, sensorId: number, targetId: number, extra: object) => ({
    id, targetType: 'relay', targetId, sensorType: sensorId === 7 ? 'voltage' : 'temperature', sensorId,
    condition: '<', threshold: sensorId === 7 ? 12.2 : 5, action: 'on', isEnabled: true, lastTriggeredAt: null, ...extra,
})

async function mockGarge(page: Page) {
    await mockSession(page, regularUser)
    // Anything a test does not name answers empty, so no call reaches a real API.
    await page.route('http://localhost:5999/api/**', route => route.fulfill({ status: 200, contentType: 'application/json', body: '[]' }))
    await mockApi(page, '/users/*/profile', { id: regularUser.id, email: regularUser.email, priceZone: 'NO2', features: ['GargeSecurity'] })
    await mockApi(page, '/api/sensors', sensors)
    await mockApi(page, '/api/switches', switches)
    await page.route('**/api/sensors/data?*', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ data: [], totalCount: 0 }) }))
}

test.describe('Automations', () => {
    test('a paused rule stays in place with its reason, toggle and Edit', async ({ page }) => {
        await mockGarge(page)
        await mockApi(page, '/api/automation', [
            rule(1, 7, 11, { runnable: true }),
            rule(2, 9, 12, { runnable: false }),
            rule(3, 7, 12, { runnable: false }),
        ])
        await page.goto('/automations')

        const running = page.getByRole('article', { name: 'Turn on Charger when Bike battery drops below 12.2 V' })
        await expect(running).toBeVisible()
        await expect(running.getByText('Paused')).toHaveCount(0)

        const offSensor = page.getByRole('article', { name: 'Turn on Heater when Garage temperature drops below 5 °C' })
        await expect(offSensor.getByText('Paused', { exact: true })).toBeVisible()
        await expect(offSensor).toContainText("This rule does not run while Garage temperature is turned off. Turn it on in Sensors. If you're out of capacity, turn another sensor off or add more.")
        await expect(offSensor.getByRole('link', { name: 'Turn it on in Sensors' })).toHaveAttribute('href', '/profile/sensors')
        await expect(offSensor.getByRole('switch')).toBeEnabled()
        await expect(offSensor.getByRole('button', { name: 'Edit' })).toBeEnabled()

        const general = page.getByRole('article', { name: 'Turn on Heater when Bike battery drops below 12.2 V' })
        await expect(general).toContainText('This rule does not run right now. A sensor it needs is turned off, or you no longer have access to its sensor or socket.')

        if (SHOTS) await page.screenshot({ path: `${SHOTS}/automations-paused.png`, fullPage: true })

        await offSensor.getByRole('button', { name: 'Edit' }).click()
        await expect(page.getByRole('heading', { name: 'Edit Rule' })).toBeVisible()
    })

    test('the paused rule fits a phone screen', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await mockGarge(page)
        await mockApi(page, '/api/automation', [rule(2, 9, 12, { runnable: false })])
        await page.goto('/automations')
        await expect(page.getByText('Paused', { exact: true })).toBeVisible()
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
        if (SHOTS) await page.screenshot({ path: `${SHOTS}/automations-paused-phone.png`, fullPage: true })
    })

    test('a paused rule on a sensor shared with the user says the owner turned it off, with no link', async ({ page }) => {
        await mockGarge(page)
        await mockApi(page, '/api/sensors', [{ ...sensors[0] }, { ...sensors[1], customName: 'Shared garage', access: 'edit' }])
        await mockApi(page, '/api/automation', [rule(2, 9, 12, { runnable: false })])
        await page.goto('/automations')

        const shared = page.getByRole('article', { name: 'Turn on Heater when Shared garage drops below 5 °C' })
        await expect(shared.getByText('Paused', { exact: true })).toBeVisible()
        await expect(shared).toContainText('This rule does not run while the owner has Shared garage turned off.')
        await expect(shared.getByRole('link')).toHaveCount(0)
        if (SHOTS) await page.screenshot({ path: `${SHOTS}/automations-paused-sharee.png`, fullPage: true })
    })

    test('turning on Garge Security on a turned off sensor says to turn the sensor on', async ({ page }) => {
        await mockGarge(page)
        await mockApi(page, '/api/sensors', [{ ...sensors[0] }])
        await page.route('**/api/sensors/7/security', route => {
            if (route.request().method() === 'PATCH') {
                return route.fulfill({ status: 409, contentType: 'application/json', body: JSON.stringify({ code: 'sensor_off', message: 'Turn this sensor on before you turn on Garge Security.' }) })
            }
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({
                sensorId: 7, enabled: false, state: 'off', reason: null, capable: true, isOwner: true,
                enforcingRule: { id: 1, targetId: 11, targetName: 'Charger', condition: '<', threshold: 12.2 },
            }) })
        })
        await page.goto('/')
        await page.getByText('Bike battery').first().click()

        const toggle = page.getByRole('switch', { name: 'Turn on Garge Security' })
        await expect(toggle).toBeEnabled()
        await toggle.click()
        await expect(page.getByText('Turn this sensor on in your profile first')).toBeVisible()
        await expect(page.getByText('Failed to save Garge Security')).toHaveCount(0)
        await expect(toggle).toHaveAttribute('aria-checked', 'false')
        if (SHOTS) await page.screenshot({ path: `${SHOTS}/security-sensor-off.png` })
    })

    test('a sensor shared with the user and turned off by its owner says so, with no Turn on', async ({ page }) => {
        await mockGarge(page)
        await mockApi(page, '/api/sensors', [
            { ...sensors[0] },
            { ...sensors[1], customName: 'Shared garage', access: 'edit' },
        ])
        await mockApi(page, '/api/sensors/capacity', { used: 1, capacity: 5, bypass: false })
        await page.goto('/profile/sensors')

        const shared = page.locator('div', { has: page.getByText('Shared garage', { exact: true }) }).filter({ hasText: 'Device code' }).last()
        await expect(shared.getByText('Off', { exact: true })).toBeVisible()
        await expect(shared).toContainText('The owner has turned this sensor off. Its readings are hidden until they turn it back on.')
        await expect(shared.getByRole('button', { name: 'Turn on' })).toHaveCount(0)
        if (SHOTS) await page.screenshot({ path: `${SHOTS}/sensors-shared-off.png`, fullPage: true })
    })
})
