import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'

import PaymentPhoneModal from '@/components/PaymentPhoneModal'

function renderModal(submitting: boolean) {
    const onCancel = vi.fn()
    render(
        <PaymentPhoneModal
            title="Pay with Vipps"
            summary="Garge Basic"
            submitting={submitting}
            onSubmit={vi.fn()}
            onCancel={onCancel}
        />,
    )
    return { onCancel }
}

describe('PaymentPhoneModal', () => {
    it('closes from the X at the top', () => {
        const { onCancel } = renderModal(false)

        fireEvent.click(screen.getByRole('button', { name: 'Close' }))

        expect(onCancel).toHaveBeenCalledTimes(1)
    })

    it('keeps the X disabled while the payment is being started', () => {
        const { onCancel } = renderModal(true)

        const close = screen.getByRole('button', { name: 'Close' })
        expect(close).toBeDisabled()
        fireEvent.click(close)

        expect(onCancel).not.toHaveBeenCalled()
    })
})
