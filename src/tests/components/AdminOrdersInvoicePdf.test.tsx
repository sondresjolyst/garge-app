import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor, act } from '@testing-library/react'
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

function deferred<T>() {
    let resolve!: (value: T) => void
    const promise = new Promise<T>(r => { resolve = r })
    return { promise, resolve }
}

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

    it('offers Download and never Make invoice PDF when the API does not send hasInvoicePdf', async () => {
        const older = order({ hasInvoice: true })
        delete older.hasInvoicePdf
        getAllOrders.mockResolvedValue([older])
        render(<AdminOrdersPage />)

        expect(await screen.findByRole('button', { name: 'Download invoice' })).toBeInTheDocument()
        expect(makeButton()).not.toBeInTheDocument()
    })

    it('offers Download and no Make invoice PDF for a refunded order with its PDF', async () => {
        getAllOrders.mockResolvedValue([order({ status: 'Refunded', hasInvoicePdf: true })])
        render(<AdminOrdersPage />)

        expect(await screen.findByRole('button', { name: 'Download invoice' })).toBeInTheDocument()
        expect(makeButton()).not.toBeInTheDocument()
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
        const answer = deferred<MakeInvoicePdfResult>()
        makeInvoicePdf.mockReturnValue(answer.promise)
        render(<AdminOrdersPage />)

        fireEvent.click(await screen.findByRole('button', { name: 'Make invoice PDF' }))
        const busy = screen.getByRole('button', { name: 'Making PDF…' })
        expect(busy).toHaveAttribute('aria-disabled', 'true')
        expect(busy).toHaveAttribute('aria-busy', 'true')
        fireEvent.click(busy)
        expect(makeInvoicePdf).toHaveBeenCalledTimes(1)
        expect(makeInvoicePdf).toHaveBeenCalledWith(5)

        answer.resolve({ outcome: 'made', invoiceId: 12 })
        expect(await screen.findByRole('button', { name: 'Download invoice' })).toBeInTheDocument()
        expect(toastSpies.success).toHaveBeenCalledWith('Invoice PDF made for order #5')
    })

    it('calls the service once for two clicks in the same tick', async () => {
        getAllOrders.mockResolvedValue([order({})])
        makeInvoicePdf.mockReturnValue(new Promise(() => {}))
        render(<AdminOrdersPage />)

        const button = await screen.findByRole('button', { name: 'Make invoice PDF' })
        act(() => {
            button.click()
            button.click()
        })

        expect(makeInvoicePdf).toHaveBeenCalledTimes(1)
    })

    it('keeps the newest orders when an older reload answers last', async () => {
        const older = deferred<AdminOrder[]>()
        const newer = deferred<AdminOrder[]>()
        getAllOrders
            .mockResolvedValueOnce([order({ id: 5 }), order({ id: 6 })])
            .mockReturnValueOnce(older.promise)
            .mockReturnValueOnce(newer.promise)
        const made5 = deferred<MakeInvoicePdfResult>()
        const made6 = deferred<MakeInvoicePdfResult>()
        makeInvoicePdf.mockImplementation((id: number) => (id === 5 ? made5.promise : made6.promise))
        render(<AdminOrdersPage />)

        const [make5, make6] = await screen.findAllByRole('button', { name: 'Make invoice PDF' })
        fireEvent.click(make5)
        fireEvent.click(make6)
        await act(async () => made5.resolve({ outcome: 'made', invoiceId: 1 }))
        await act(async () => made6.resolve({ outcome: 'made', invoiceId: 2 }))
        expect(getAllOrders).toHaveBeenCalledTimes(3)

        await act(async () => newer.resolve([order({ id: 5, hasInvoicePdf: true }), order({ id: 6, hasInvoicePdf: true })]))
        await act(async () => older.resolve([order({ id: 5, hasInvoicePdf: true }), order({ id: 6 })]))

        expect(screen.getAllByRole('button', { name: 'Download invoice' })).toHaveLength(2)
        expect(makeButton()).not.toBeInTheDocument()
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
        expect(await screen.findByRole('button', { name: 'Make invoice PDF' })).toHaveAttribute('aria-disabled', 'false')
    })
})
