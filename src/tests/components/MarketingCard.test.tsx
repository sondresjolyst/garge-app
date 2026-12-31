import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { resetTestMocks, toastSpies } from '@sjolystinnovation/app-kit/testing'
import type { MarketingConfig } from '@/services/marketingService'

// What app-kit's request throws for a validation problem: one message, with the field messages kept.
const validationFailure = (fieldErrors: Record<string, string[]>) =>
    Object.assign(new Error('One or more validation errors occurred.'), {
        fieldErrors,
        fieldErrorDetails: Object.fromEntries(Object.entries(fieldErrors).map(([k, v]) => [k, v.map(message => ({ message }))])),
    })

const { getSettings, updateSettings } = vi.hoisted(() => ({
    getSettings: vi.fn(),
    updateSettings: vi.fn(),
}))

vi.mock('@sjolystinnovation/app-kit/toast', async () => (await import('@sjolystinnovation/app-kit/testing')).toastMock())
vi.mock('@/services/marketingService', () => ({
    default: {
        getSettings: () => getSettings(),
        updateSettings: (...a: unknown[]) => updateSettings(...a),
    },
}))

import MarketingCard from '@/components/admin/MarketingCard'

const STORED: MarketingConfig = { metaPixelId: '123456789012345', tikTokPixelId: null, googleAnalyticsId: null }

beforeEach(resetTestMocks)
beforeEach(() => {
    vi.clearAllMocks()
    getSettings.mockResolvedValue(STORED)
    updateSettings.mockImplementation((s: MarketingConfig) => Promise.resolve(s))
})

const tikTok = () => screen.getByLabelText('TikTok Pixel ID')
const analytics = () => screen.getByLabelText('Google Analytics measurement ID')
const save = () => fireEvent.click(screen.getByRole('button', { name: 'Save' }))

describe('MarketingCard', () => {
    it('shows the stored IDs with Save off until something changes', async () => {
        render(<MarketingCard />)

        expect(await screen.findByLabelText('Meta Pixel ID')).toHaveValue('123456789012345')
        expect(tikTok()).toHaveValue('')
        expect(analytics()).toHaveValue('')
        expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    })

    it('saves all three IDs, trimmed, with a blank ID as null', async () => {
        render(<MarketingCard />)
        fireEvent.change(await screen.findByLabelText('Meta Pixel ID'), { target: { value: '' } })
        fireEvent.change(tikTok(), { target: { value: ' C4A1B2C3D4E5F6G7H8I9 ' } })
        fireEvent.change(analytics(), { target: { value: 'G-ABC123DEF4' } })

        save()

        await waitFor(() => expect(updateSettings).toHaveBeenCalledWith({
            metaPixelId: null,
            tikTokPixelId: 'C4A1B2C3D4E5F6G7H8I9',
            googleAnalyticsId: 'G-ABC123DEF4',
        }))
        expect(toastSpies.success).toHaveBeenCalledWith('Marketing settings saved')
        expect(tikTok()).toHaveValue('C4A1B2C3D4E5F6G7H8I9')
    })

    it.each([
        ['Meta Pixel ID', '12ab34', 'Enter the Meta Pixel ID as 5 to 20 digits.'],
        ['TikTok Pixel ID', 'c4a1b2c3d4e5f6g7h8i9', 'Enter the TikTok Pixel ID as 10 to 32 capital letters and digits.'],
        ['Google Analytics measurement ID', 'UA-12345678', 'Enter a measurement ID that starts with G-, such as G-ABC123DEF4.'],
    ])('refuses a %s that is not valid before sending anything', async (label, value, message) => {
        render(<MarketingCard />)
        fireEvent.change(await screen.findByLabelText(label), { target: { value } })

        save()

        expect(await screen.findByText(message)).toBeInTheDocument()
        expect(screen.getByLabelText(label)).toHaveAttribute('aria-invalid', 'true')
        expect(updateSettings).not.toHaveBeenCalled()
    })

    it('shows the API refusal on its field', async () => {
        updateSettings.mockRejectedValue(validationFailure({ GoogleAnalyticsId: ['The measurement ID is not valid.'] }))
        render(<MarketingCard />)
        fireEvent.change(await screen.findByLabelText('Google Analytics measurement ID'), { target: { value: 'G-ABCD' } })

        save()

        expect(await screen.findByText('The measurement ID is not valid.')).toBeInTheDocument()
        expect(analytics()).toHaveAttribute('aria-invalid', 'true')
        expect(toastSpies.error).toHaveBeenCalledWith('Check the highlighted fields')
    })

    it('shows no form when the stored IDs cannot be loaded', async () => {
        getSettings.mockRejectedValue(new Error('Failed to load the marketing settings'))
        render(<MarketingCard />)

        expect(await screen.findByText('Could not load the marketing settings.')).toBeInTheDocument()
        expect(screen.queryByRole('button', { name: 'Save' })).not.toBeInTheDocument()
    })
})
