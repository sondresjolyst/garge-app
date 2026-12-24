import { describe, it, expect, vi, beforeEach } from 'vitest'
import { AxiosError, AxiosHeaders } from 'axios'
import ShopService from '@/services/shopService'

vi.mock('@/services/axiosInstance', async () => (await import('@/tests/axiosMock')).axiosInstanceMock())

import { axiosSpies, resetAxiosSpies } from '@/tests/axiosMock'

function failed(status: number, data: unknown): AxiosError {
    const headers = new AxiosHeaders()
    const err = new AxiosError('request failed', String(status))
    err.response = { status, statusText: '', headers, config: { headers } as never, data }
    return err
}

beforeEach(resetAxiosSpies)

describe('ShopService.makeInvoicePdf', () => {
    it('posts to the regenerate route and gives the invoice id', async () => {
        axiosSpies.post.mockResolvedValueOnce({ data: { invoiceId: 12 } })

        expect(await ShopService.makeInvoicePdf(5)).toEqual({ outcome: 'made', invoiceId: 12 })
        expect(axiosSpies.post).toHaveBeenCalledWith('/shop/orders/5/invoice/regenerate')
    })

    it('reports a 409 as a stored PDF with the API message', async () => {
        axiosSpies.post.mockRejectedValueOnce(failed(409, 'This invoice is issued and kept as it is.'))

        expect(await ShopService.makeInvoicePdf(5)).toEqual({ outcome: 'stored', message: 'This invoice is issued and kept as it is.' })
    })

    it('passes on any other failure', async () => {
        const err = failed(400, 'Order is not in Paid state.')
        axiosSpies.post.mockRejectedValueOnce(err)

        await expect(ShopService.makeInvoicePdf(5)).rejects.toBe(err)
    })
})
