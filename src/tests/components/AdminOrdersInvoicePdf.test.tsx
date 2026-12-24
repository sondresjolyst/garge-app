import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { AxiosError, AxiosHeaders } from 'axios'
import type { AdminOrder, MakeInvoicePdfResult } from '@/services/shopService'
import { toastSpies, resetTestMocks } from '@sjolystinnovation/app-kit/testing'

const { getAllOrders, makeInvoicePdf } = vi.hoisted(() => ({ getAllOrders: vi.fn(), makeInvoicePdf: vi.fn() }))

vi.mock('@sjolystinnovation/app-kit/toast', async () => (await import('@sjolystinnovation/app-kit/testing')).toastMock())
vi.mock('@/services/shopService', () => ({
    default: { getAllOrders: () => getAllOrders(), makeInvoicePdf: (id: number) => makeInvoicePdf(id) },
}))

import AdminOrdersPage from '@/app/(protected)/admin/orders/page'

const order = (over: Partial<AdminOrder>): AdminOrder => ({
    id: 5, userId: 'u', vippsOrderId: 'garge-order-000005', status: 'Paid', totalInOre: 10000,
    capturedInOre: 10000, refundedInOre: 0, shippingAddress: null, shippedAt: null,
    hasInvoice: true, hasInvoicePdf: false, isTest: false,
    items: [], createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(),
    userEmail: 'ada@example.com', userName: 'Ada', ...over,
})

function serverError(message: string): AxiosError {
    const headers = new AxiosHeaders()
    const err = new AxiosError('request failed', '500')
    err.response = { status: 500, statusText: '', headers, config: { headers } as never, data: message }
    return err
}

const makeButton = () => screen.queryByRole('button', { name: /make invoice pdf|making pdf/i })
const downloadButton = () => screen.queryByRole('button', { name: 'Download invoice' })

beforeEach(resetTestMocks)

describe('Admin orders, invoice PDF', () => {
    it('offers Download only when the PDF is stored', async () => {
        getAllOrders.mockResolvedValue([order({ hasInvoicePdf: true })])
        render(<AdminOrdersPage />)

        expect(await screen.findByRole('button', { name: 'Download invoice' })).toBeInTheDocument()
        expect(makeButton()).not.toBeInTheDocument()
    })

    it.each([
        ['an invoice without its PDF', { hasInvoice: true }],
        ['no invoice', { hasInvoice: false }],
    ])('offers Make invoice PDF instead of Download for a paid order with %s', async (_, over) => {
        getAllOrders.mockResolvedValue([order(over)])
        render(<AdminOrdersPage />)

        expect(await screen.findByRole('button', { name: 'Make invoice PDF' })).toBeInTheDocument()
        expect(downloadButton()).not.toBeInTheDocument()
    })

    it('offers neither for an order that is not paid', async () => {
        getAllOrders.mockResolvedValue([order({ status: 'Refunded' })])
        render(<AdminOrdersPage />)

        await screen.findByText('Order #5')
        expect(makeButton()).not.toBeInTheDocument()
        expect(downloadButton()).not.toBeInTheDocument()
    })

    it('calls the service once and stays disabled while it runs, then turns into Download', async () => {
        getAllOrders.mockResolvedValueOnce([order({})]).mockResolvedValueOnce([order({ hasInvoicePdf: true })])
        let answer!: (r: MakeInvoicePdfResult) => void
        makeInvoicePdf.mockReturnValue(new Promise<MakeInvoicePdfResult>(r => { answer = r }))
        render(<AdminOrdersPage />)

        fireEvent.click(await screen.findByRole('button', { name: 'Make invoice PDF' }))
        const busy = screen.getByRole('button', { name: 'Making PDF…' })
        expect(busy).toBeDisabled()
        fireEvent.click(busy)
        expect(makeInvoicePdf).toHaveBeenCalledTimes(1)
        expect(makeInvoicePdf).toHaveBeenCalledWith(5)

        answer({ outcome: 'made', invoiceId: 12 })
        expect(await screen.findByRole('button', { name: 'Download invoice' })).toBeInTheDocument()
        expect(toastSpies.success).toHaveBeenCalledWith('Invoice PDF made for order #5')
    })

    it('shows the API message and reloads when the PDF was stored meanwhile', async () => {
        getAllOrders.mockResolvedValueOnce([order({})]).mockResolvedValueOnce([order({ hasInvoicePdf: true })])
        makeInvoicePdf.mockResolvedValue({ outcome: 'stored', message: 'This invoice is issued and kept as it is.' })
        render(<AdminOrdersPage />)

        fireEvent.click(await screen.findByRole('button', { name: 'Make invoice PDF' }))

        expect(await screen.findByRole('button', { name: 'Download invoice' })).toBeInTheDocument()
        expect(toastSpies.info).toHaveBeenCalledWith('This invoice is issued and kept as it is.')
        expect(getAllOrders).toHaveBeenCalledTimes(2)
    })

    it('shows the failure and lets the admin try again', async () => {
        getAllOrders.mockResolvedValue([order({})])
        makeInvoicePdf.mockRejectedValue(serverError('Failed to regenerate invoice.'))
        render(<AdminOrdersPage />)

        fireEvent.click(await screen.findByRole('button', { name: 'Make invoice PDF' }))

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Failed to regenerate invoice.'))
        expect(await screen.findByRole('button', { name: 'Make invoice PDF' })).toBeEnabled()
    })
})
