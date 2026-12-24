import { test, expect, Page } from '@playwright/test'
import { mockSession, mockApi, adminUser } from './helpers/auth'

function reservedOrder(opts: {
    id: number; createdDaysAgo: number; isTest?: boolean;
}): unknown {
    const created = new Date(Date.now() - opts.createdDaysAgo * 24 * 60 * 60 * 1000)
    return {
        id: opts.id, userId: 'user-1', userEmail: 'buyer@example.com', userName: 'Buyer Bob',
        vippsOrderId: String(opts.id), status: 'Reserved', totalInOre: 50000,
        shippingAddress: 'Testgata 1', shippedAt: null,
        hasInvoice: false, hasInvoicePdf: false, isTest: opts.isTest ?? false,
        items: [{ id: 1, shopItemId: 1, shopItemName: 'Sensor', quantity: 1, priceAtPurchaseInOre: 50000 }],
        createdAt: created.toISOString(),
        updatedAt: created.toISOString(),
    }
}

function paidOrder(opts: { id: number; hasInvoice: boolean; hasInvoicePdf?: boolean }): unknown {
    const created = new Date()
    return {
        id: opts.id, userId: 'user-1', userEmail: 'buyer@example.com', userName: 'Buyer Bob',
        vippsOrderId: String(opts.id), status: 'Paid', totalInOre: 50000,
        shippingAddress: 'Testgata 1', shippedAt: created.toISOString(),
        hasInvoice: opts.hasInvoice, hasInvoicePdf: opts.hasInvoicePdf ?? opts.hasInvoice, isTest: false,
        items: [{ id: 1, shopItemId: 1, shopItemName: 'Sensor', quantity: 1, priceAtPurchaseInOre: 50000 }],
        createdAt: created.toISOString(),
        updatedAt: created.toISOString(),
    }
}

async function setup(page: Page, orders: unknown[]) {
    await mockSession(page, adminUser)
    await mockApi(page, '/shop/orders', orders)
    await page.goto('/admin/orders')
}

test.describe('Admin orders page', () => {
    test('shows empty state when no orders', async ({ page }) => {
        await setup(page, [])
        await expect(page.getByText(/no orders yet/i)).toBeVisible()
    })

    test('renders Reserved order with countdown', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 1 })])
        await expect(page.getByText(/order #1/i)).toBeVisible()
        await expect(page.getByText(/reservation expires in/i)).toBeVisible()
    })

    test('reservation 1 day from expiry shows red warning', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 6 })])
        const text = page.getByText(/reservation expires in 1 day/i)
        await expect(text).toBeVisible()
    })

    test('expired reservation shows red expiry message', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 8 })])
        await expect(page.getByText(/reservation expired/i)).toBeVisible()
    })

    test('test-mode order shows TEST pill', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 1, isTest: true })])
        await expect(page.getByTitle('Test mode')).toBeVisible()
    })

    test('shows shipping address', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 1 })])
        await expect(page.getByText(/ship to/i)).toBeVisible()
        await expect(page.getByText('Testgata 1')).toBeVisible()
    })

    test('Charge & ship button opens confirm modal', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 1 })])
        await page.getByRole('button', { name: /charge & ship/i }).click()
        await expect(page.getByRole('alertdialog')).toBeVisible()
        await expect(page.getByRole('heading', { name: /charge & ship/i })).toBeVisible()
    })

    test('Cancel order button opens confirm modal', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 1 })])
        await page.getByRole('button', { name: /cancel order/i }).click()
        await expect(page.getByRole('alertdialog')).toBeVisible()
    })

    test('Escape closes the Charge & ship confirm modal', async ({ page }) => {
        await setup(page, [reservedOrder({ id: 1, createdDaysAgo: 1 })])
        await page.getByRole('button', { name: /charge & ship/i }).click()
        await expect(page.getByRole('alertdialog')).toBeVisible()
        await page.keyboard.press('Escape')
        await expect(page.getByRole('alertdialog')).not.toBeVisible()
    })

    test('Paid order with invoice shows Download invoice button', async ({ page }) => {
        await setup(page, [paidOrder({ id: 7, hasInvoice: true })])
        await expect(page.getByRole('button', { name: /download invoice/i })).toBeVisible()
    })

    test('Paid order without invoice hides Download invoice button', async ({ page }) => {
        await setup(page, [paidOrder({ id: 8, hasInvoice: false })])
        await expect(page.getByRole('button', { name: /download invoice/i })).toHaveCount(0)
    })

    test('Make invoice PDF turns into Download invoice once the PDF is made', async ({ page }) => {
        let pdfMade = false
        await mockSession(page, adminUser)
        await page.route('**/shop/orders', route => route.fulfill({
            contentType: 'application/json',
            body: JSON.stringify([paidOrder({ id: 9, hasInvoice: true, hasInvoicePdf: pdfMade })]),
        }))
        await page.route('**/shop/orders/9/invoice/regenerate', route => {
            pdfMade = true
            return route.fulfill({ contentType: 'application/json', body: JSON.stringify({ invoiceId: 3 }) })
        })
        await page.goto('/admin/orders')

        await expect(page.getByRole('button', { name: /download invoice/i })).toHaveCount(0)
        await page.getByRole('button', { name: 'Make invoice PDF' }).click()
        await expect(page.getByRole('button', { name: /download invoice/i })).toBeVisible()
    })
})
