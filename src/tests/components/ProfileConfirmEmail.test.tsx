import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { auth, makeSession, navigation, resetTestMocks, setSession, toastSpies } from '@sjolystinnovation/app-kit/testing'
import { refusal } from '@/tests/signUpRefusal'
import { axiosSpies, resetAxiosSpies } from '@/tests/axiosMock'
import { AxiosError, AxiosHeaders } from 'axios'

// The profile verifies the email with the code, then signs the user out.

const {
    getUserProfile, resendVerification, getDataRetention,
    getAllSensors, getAllSwitches, isPushSupported, isPushSubscribed, verifyEmail,
} = vi.hoisted(() => ({
    verifyEmail: vi.fn(),
    getUserProfile: vi.fn(),
    resendVerification: vi.fn(),
    getDataRetention: vi.fn(),
    getAllSensors: vi.fn(),
    getAllSwitches: vi.fn(),
    isPushSupported: vi.fn(),
    isPushSubscribed: vi.fn(),
}))

vi.mock('@/services/axiosInstance', async () => (await import('@/tests/axiosMock')).axiosInstanceMock())
vi.mock('@/services/publicClient', () => ({ default: { get: vi.fn(), post: vi.fn() } }))
vi.mock('next/navigation', async () => (await import('@sjolystinnovation/app-kit/testing')).nextNavigationMock())
vi.mock('next-auth/react', async () => (await import('@sjolystinnovation/app-kit/testing')).nextAuthMock())
vi.mock('@/services/userService', () => ({
    default: {
        getUserProfile: () => getUserProfile(),
        resendVerification: (...a: unknown[]) => resendVerification(...a),
        getDataRetention: (...a: unknown[]) => getDataRetention(...a),
        updatePreferences: vi.fn(() => Promise.resolve({})),
        verifyEmail: (...a: unknown[]) => verifyEmail(...a),
    },
}))
vi.mock('@/services/sensorService', () => ({ default: { getAllSensors: () => getAllSensors() } }))
vi.mock('@/services/switchService', () => ({ default: { getAllSwitches: () => getAllSwitches() } }))
vi.mock('@/services/pushNotificationService', () => ({
    isPushSupported: () => isPushSupported(),
    isPushSubscribed: () => isPushSubscribed(),
    subscribeToPush: vi.fn(),
    unsubscribeFromPush: vi.fn(),
    sendTestNotification: vi.fn(),
}))
vi.mock('@/hooks/useCanClaimDevice', () => ({
    useCanClaimDevice: () => ({
        canClaim: true, loading: false, used: 0, capacity: 5, bypass: false, refresh: vi.fn(),
    }),
}))
vi.mock('sonner', async () => (await import('@sjolystinnovation/app-kit/testing')).toastMock())

import ProfilePage from '@/app/(protected)/profile/page'

const unconfirmedUser = {
    id: 'u1',
    email: 'a@example.com',
    firstName: 'A',
    lastName: 'B',
    emailConfirmed: false,
    priceZone: 'NO2',
    offlineAlertThresholdHours: 4,
    emailNotificationsEnabled: true,
    features: [],
}

beforeEach(() => {
    vi.clearAllMocks()
    resetTestMocks()
    setSession(makeSession())
    getUserProfile.mockResolvedValue(unconfirmedUser)
    getDataRetention.mockResolvedValue({ optOut: false })
    getAllSensors.mockResolvedValue([])
    getAllSwitches.mockResolvedValue([])
    isPushSupported.mockReturnValue(false)
    isPushSubscribed.mockResolvedValue(false)
    resetAxiosSpies()
})

/** Runs verify through the real service, so the API's answer reaches the page as it would. */
async function verifyThroughService(answer: unknown) {
    const real = (await vi.importActual<typeof import('@/services/userService')>('@/services/userService')).default
    axiosSpies.post.mockRejectedValueOnce(answer)
    verifyEmail.mockImplementation((data: { code: string }) => real.verifyEmail(data))
}

const confirm = async (code: string) => {
    fireEvent.change(await screen.findByPlaceholderText('Verification code'), { target: { value: code } })
    fireEvent.click(screen.getByRole('button', { name: /^Confirm$/ }))
}

describe('ProfilePage email confirmation', () => {
    it.each([
        ['invalidCode', 400, 'The code is wrong or has expired. Check the email or send a new code.'],
        ['tooManyAttempts', 429, 'Too many wrong codes. Wait up to an hour for the code to expire, then send a new code.'],
        ['tooManyRequests', 429, 'Too many attempts. Try again later.'],
    ])('shows garge text for %s and stays signed in', async (code, status, text) => {
        verifyEmail.mockRejectedValue(await refusal(status, { message: 'The API text.', code }))
        render(<ProfilePage />)

        await confirm('ABC123')

        expect(await screen.findByText(text)).toBeInTheDocument()
        expect(verifyEmail).toHaveBeenCalledWith({ code: 'ABC123' })
        expect(screen.getByText('Pending')).toBeInTheDocument()
        expect(auth.signOut).not.toHaveBeenCalled()
        expect(navigation.router.replace).not.toHaveBeenCalled()
        // The button works again for the next try.
        expect(screen.getByRole('button', { name: /^Confirm$/ })).toBeEnabled()
    })

    it('says there is no connection when the request gets no answer', async () => {
        await verifyThroughService(new AxiosError('Network Error', 'ERR_NETWORK'))
        render(<ProfilePage />)

        await confirm('ABC123')

        expect(await screen.findByText('No connection. Try again.')).toBeInTheDocument()
        expect(axiosSpies.post).toHaveBeenCalledWith('/auth/verify-email', { code: 'ABC123' })
        expect(screen.getByRole('button', { name: /^Confirm$/ })).toBeEnabled()
    })

    it('asks the user to sign in again on a 401 without a body', async () => {
        await verifyThroughService(new AxiosError('Unauthorized', '401', undefined, undefined,
            { status: 401, statusText: '', headers: {}, config: { headers: new AxiosHeaders() }, data: '' }))
        render(<ProfilePage />)

        await confirm('ABC123')

        expect(await screen.findByText('Sign in again, then try again.')).toBeInTheDocument()
    })

    it('shows the email as confirmed when it is already verified', async () => {
        verifyEmail.mockRejectedValue(await refusal(409, { message: 'The API text.', code: 'alreadyVerified' }))
        render(<ProfilePage />)

        await confirm('ABC123')

        expect(await screen.findByText('Your email is already verified.')).toBeInTheDocument()
        expect(screen.getByText('Confirmed')).toBeInTheDocument()
        expect(screen.queryByPlaceholderText('Verification code')).not.toBeInTheDocument()
    })

    it('keeps Confirm off while the code is empty', async () => {
        render(<ProfilePage />)
        const input = await screen.findByPlaceholderText('Verification code')
        const button = screen.getByRole('button', { name: /^Confirm$/ })

        expect(button).toBeDisabled()
        fireEvent.change(input, { target: { value: '   ' } })
        expect(button).toBeDisabled()
        fireEvent.change(input, { target: { value: 'AB12CD' } })
        expect(button).toBeEnabled()
    })

    it('says the email is verified, signs out and goes to sign in', async () => {
        verifyEmail.mockResolvedValue({ message: 'Email verified.' })
        auth.signOut.mockResolvedValue(undefined)
        render(<ProfilePage />)

        await confirm(' ABC123 ')

        await waitFor(() => expect(navigation.router.replace).toHaveBeenCalledWith('/login'))
        expect(verifyEmail).toHaveBeenCalledWith({ code: 'ABC123' })
        expect(toastSpies.success).toHaveBeenCalledWith('Your email is verified. Sign in again to continue.')
        expect(auth.signOut).toHaveBeenCalledWith({ redirect: false })
        expect(auth.signOut.mock.invocationCallOrder[0]).toBeLessThan(navigation.router.replace.mock.invocationCallOrder[0])
    })

    it('goes to sign in even when the sign-out fails', async () => {
        verifyEmail.mockResolvedValue({ message: 'Email verified.' })
        auth.signOut.mockRejectedValue(new Error('offline'))
        render(<ProfilePage />)

        await confirm('ABC123')

        await waitFor(() => expect(navigation.router.replace).toHaveBeenCalledWith('/login'))
    })
})

describe('ProfilePage code from the email link', () => {
    it('fills in the code from the link, ignores the email and clears the link', async () => {
        navigation.searchParams = new URLSearchParams({ email: 'other@example.com', code: 'XY98ZW' })
        verifyEmail.mockResolvedValue({ message: 'Email verified.' })
        render(<ProfilePage />)

        expect(await screen.findByPlaceholderText('Verification code')).toHaveValue('XY98ZW')
        expect(navigation.router.replace).toHaveBeenCalledWith('/profile')
        fireEvent.click(screen.getByRole('button', { name: /^Confirm$/ }))

        await waitFor(() => expect(verifyEmail).toHaveBeenCalledWith({ code: 'XY98ZW' }))
    })

    it('leaves the code empty and the address alone without a link', async () => {
        render(<ProfilePage />)

        expect(await screen.findByPlaceholderText('Verification code')).toHaveValue('')
        expect(navigation.router.replace).not.toHaveBeenCalled()
    })
})
