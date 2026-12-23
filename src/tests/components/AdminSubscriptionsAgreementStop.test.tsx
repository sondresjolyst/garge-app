import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { toastSpies, resetTestMocks } from '@sjolystinnovation/app-kit/testing'

const { getAllSubscriptions, clearAgreementStop } = vi.hoisted(() => ({
    getAllSubscriptions: vi.fn(),
    clearAgreementStop: vi.fn(),
}))

vi.mock('@sjolystinnovation/app-kit/toast', async () => (await import('@sjolystinnovation/app-kit/testing')).toastMock())
vi.mock('@/services/subscriptionService', () => ({
    default: {
        getAllSubscriptions: () => getAllSubscriptions(),
        clearAgreementStop: (id: number, confirm: boolean) => clearAgreementStop(id, confirm),
        getSubscriptionInvoices: vi.fn(),
        refundCharge: vi.fn(),
        downloadSubscriptionInvoice: vi.fn(),
    },
}))

import AdminSubscriptionsPage from '@/app/(protected)/admin/subscriptions/page'

const base = {
    userId: 'u1', userEmail: 'ada@example.com', userName: 'Ada', productName: 'Garge Basic', productType: 'Primary',
    priceInOre: 29900, quantity: 1, interval: 'Monthly', status: 'Active', isTest: false, startDate: null, nextChargeDate: null,
    invoiceCount: 0, createdAt: '2026-09-01T00:00:00Z', updatedAt: '2026-09-01T00:00:00Z',
}

beforeEach(resetTestMocks)
beforeEach(() => {
    vi.clearAllMocks()
    clearAgreementStop.mockResolvedValue(undefined)
})

async function openClear() {
    render(<AdminSubscriptionsPage />)
    fireEvent.click(await screen.findByRole('button', { name: 'Clear agreement stop' }))
}

describe('AdminSubscriptionsPage agreement stop', () => {
    it('offers the action only on a subscription with a waiting stop', async () => {
        getAllSubscriptions.mockResolvedValue([
            { ...base, id: 3, agreementStopRequestedAt: '2026-12-20T08:00:00Z', hasVippsAgreement: true },
            { ...base, id: 4, agreementStopRequestedAt: null, hasVippsAgreement: true },
        ])
        render(<AdminSubscriptionsPage />)

        expect(await screen.findAllByRole('button', { name: 'Clear agreement stop' })).toHaveLength(1)
    })

    it('clears a stop with an agreement and reloads the list', async () => {
        getAllSubscriptions
            .mockResolvedValueOnce([{ ...base, id: 3, agreementStopRequestedAt: '2026-12-20T08:00:00Z', hasVippsAgreement: true }])
            .mockResolvedValue([{ ...base, id: 3, status: 'Stopped', agreementStopRequestedAt: null, hasVippsAgreement: true }])
        await openClear()
        expect(screen.queryByRole('checkbox')).not.toBeInTheDocument()

        fireEvent.click(screen.getByRole('button', { name: 'Clear stop' }))

        await waitFor(() => expect(clearAgreementStop).toHaveBeenCalledWith(3, false))
        await waitFor(() => expect(screen.queryByRole('button', { name: 'Clear agreement stop' })).not.toBeInTheDocument())
    })

    it('needs the confirmation for a subscription without an agreement', async () => {
        getAllSubscriptions.mockResolvedValue([{ ...base, id: 5, status: 'Pending', agreementStopRequestedAt: '2026-12-20T08:00:00Z', hasVippsAgreement: false }])
        await openClear()

        fireEvent.click(screen.getByRole('button', { name: 'Clear stop' }))
        await waitFor(() => expect(toastSpies.error).toHaveBeenCalled())
        expect(clearAgreementStop).not.toHaveBeenCalled()

        fireEvent.click(screen.getByRole('checkbox'))
        fireEvent.click(screen.getByRole('button', { name: 'Clear stop' }))
        await waitFor(() => expect(clearAgreementStop).toHaveBeenCalledWith(5, true))
    })

    it('shows the API message when Vipps has not ended the agreement', async () => {
        getAllSubscriptions.mockResolvedValue([{ ...base, id: 3, agreementStopRequestedAt: '2026-12-20T08:00:00Z', hasVippsAgreement: true }])
        clearAgreementStop.mockRejectedValue(new Error('The agreement is ACTIVE in Vipps. Stop it there first.'))
        await openClear()

        fireEvent.click(screen.getByRole('button', { name: 'Clear stop' }))

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('The agreement is ACTIVE in Vipps. Stop it there first.'))
        expect(screen.getByRole('button', { name: 'Clear stop' })).toBeInTheDocument()
    })
})

describe('AdminSubscriptionsPage agreement stop, list reload', () => {
    it('keeps the cleared row when the reload fails', async () => {
        getAllSubscriptions
            .mockResolvedValueOnce([{ ...base, id: 3, agreementStopRequestedAt: '2026-12-20T08:00:00Z', hasVippsAgreement: true }])
            .mockRejectedValue(new Error('offline'))
        await openClear()

        fireEvent.click(screen.getByRole('button', { name: 'Clear stop' }))

        await waitFor(() => expect(toastSpies.success).toHaveBeenCalled())
        expect(toastSpies.error).not.toHaveBeenCalled()
        expect(screen.queryByRole('button', { name: 'Clear agreement stop' })).not.toBeInTheDocument()
    })

    it('closes when the stop was already cleared elsewhere', async () => {
        getAllSubscriptions
            .mockResolvedValueOnce([{ ...base, id: 3, agreementStopRequestedAt: '2026-12-20T08:00:00Z', hasVippsAgreement: true }])
            .mockResolvedValue([{ ...base, id: 3, agreementStopRequestedAt: null, hasVippsAgreement: true }])
        clearAgreementStop.mockRejectedValue(new Error('No agreement stop is waiting on this subscription.'))
        await openClear()

        fireEvent.click(screen.getByRole('button', { name: 'Clear stop' }))

        await waitFor(() => expect(screen.queryByRole('button', { name: 'Clear stop' })).not.toBeInTheDocument())
        expect(toastSpies.error).toHaveBeenCalledWith('No agreement stop is waiting on this subscription.')
    })
})
