import { describe, it, expect, vi, afterEach } from 'vitest'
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

function phoneScreen() {
    Object.defineProperty(window, 'matchMedia', {
        configurable: true,
        value: (query: string) => ({
            matches: query.includes('max-width'),
            media: query,
            addEventListener: () => {},
            removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    })
}

afterEach(() => {
    Reflect.deleteProperty(window, 'matchMedia')
    vi.restoreAllMocks()
})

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

    it('puts focus in the phone field, not on the X', () => {
        renderModal(false)

        expect(document.activeElement).toBe(screen.getByRole('textbox'))
    })

    it('shows the X in the phone view and disables it while submitting', () => {
        phoneScreen()
        vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
        const { onCancel } = renderModal(true)

        const view = document.querySelector('[data-phone-view-root]')
        expect(view).not.toBeNull()
        const close = screen.getByRole('button', { name: 'Close' })
        expect(view).toContainElement(close)
        expect(close).toBeDisabled()
        fireEvent.click(close)

        expect(onCancel).not.toHaveBeenCalled()
    })
})
