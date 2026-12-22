import { describe, it, expect, vi, beforeEach } from 'vitest'

const { publicSpies } = vi.hoisted(() => ({ publicSpies: { get: vi.fn(), post: vi.fn() } }))

vi.mock('@/services/axiosInstance', async () => (await import('@/tests/axiosMock')).axiosInstanceMock())
vi.mock('@/services/publicClient', () => ({ default: publicSpies }))
vi.mock('next-auth/react', async () => (await import('@sjolystinnovation/app-kit/testing')).nextAuthMock())

import UserService from '@/services/userService'
import { resetTestMocks } from '@sjolystinnovation/app-kit/testing'
import { apiErrorCode, apiFieldErrors } from '@sjolystinnovation/app-kit/api'
import { axiosSpies, resetAxiosSpies } from '@/tests/axiosMock'
import { AxiosError, AxiosHeaders } from 'axios'

const validRegistration = {
    firstName: 'Ada',
    lastName: 'Lovelace',
    userName: 'ada',
    email: 'ada@example.com',
    password: 'Sup3r!secret',
    ageConfirmed: true,
    termsAccepted: true,
    termsVersion: 'v1',
    locale: 'en',
}

beforeEach(() => {
    resetTestMocks()
    resetAxiosSpies()
    publicSpies.get.mockReset()
    publicSpies.post.mockReset()
})

const refusedWith = (status: number, data: unknown) =>
    new AxiosError('refused', String(status), undefined, undefined,
        { status, statusText: '', headers: {}, config: { headers: new AxiosHeaders() }, data })

describe('UserService password reset', () => {
    it('asks for a reset code on the anonymous client, without the session', async () => {
        publicSpies.post.mockResolvedValueOnce({ data: { message: 'sent' } })

        expect(await UserService.requestPasswordReset({ email: 'kari@example.no' })).toEqual({ message: 'sent' })
        expect(publicSpies.post).toHaveBeenCalledWith('/auth/request-password-reset', { email: 'kari@example.no' })
        expect(axiosSpies.post).not.toHaveBeenCalled()
    })

    it('sends the new password in camelCase on the anonymous client', async () => {
        publicSpies.post.mockResolvedValueOnce({ data: { message: 'Password reset.' } })

        await UserService.resetPassword({ email: 'kari@example.no', code: 'AB12CD', newPassword: 'Password1' })

        expect(publicSpies.post).toHaveBeenCalledWith('/auth/reset-password', { email: 'kari@example.no', code: 'AB12CD', newPassword: 'Password1' })
        expect(axiosSpies.post).not.toHaveBeenCalled()
    })

    // garge-app#592: the field errors and codes must reach the flow, so they show under the field.
    it('keeps the field errors of a refused reset', async () => {
        publicSpies.post.mockRejectedValueOnce(refusedWith(400, {
            title: 'One or more validation errors occurred.',
            errors: { NewPassword: ["Passwords must have at least one uppercase ('A'-'Z')."] },
            codes: { NewPassword: ['passwordRequiresUpper'] },
        }))

        const error = await UserService.resetPassword({ email: 'kari@example.no', code: 'AB12CD', newPassword: 'password1' }).catch((e: unknown) => e)

        expect(apiFieldErrors(error)).toEqual({ newPassword: ["Passwords must have at least one uppercase ('A'-'Z')."] })
        expect((error as { fieldErrorDetails?: unknown }).fieldErrorDetails).toEqual({
            newPassword: [{ message: "Passwords must have at least one uppercase ('A'-'Z').", code: 'passwordRequiresUpper' }],
        })
    })

    it('keeps the code of a refused reset', async () => {
        publicSpies.post.mockRejectedValueOnce(refusedWith(400, { message: 'Invalid or expired reset code.', code: 'invalidResetCode' }))

        const error = await UserService.resetPassword({ email: 'kari@example.no', code: 'WRONG1', newPassword: 'Password1' }).catch((e: unknown) => e)

        expect((error as Error).message).toBe('Invalid or expired reset code.')
        expect(apiErrorCode(error)).toBe('invalidResetCode')
    })

    it('keeps the code of a refused code request', async () => {
        publicSpies.post.mockRejectedValueOnce(refusedWith(400, {
            title: 'One or more validation errors occurred.', errors: { Email: ['Required.'] }, codes: { Email: ['required'] },
        }))

        const error = await UserService.requestPasswordReset({ email: '' }).catch((e: unknown) => e)

        expect(apiFieldErrors(error)).toEqual({ email: ['Required.'] })
    })
})

describe('UserService.register', () => {
    it('posts the sign-up on the anonymous client, without the session', async () => {
        publicSpies.post.mockResolvedValueOnce({ data: { message: 'Check your email.' } })

        expect(await UserService.register(validRegistration)).toEqual({ message: 'Check your email.' })
        expect(publicSpies.post).toHaveBeenCalledWith('/auth/register', validRegistration)
        expect(axiosSpies.post).not.toHaveBeenCalled()
    })

    it('keeps the field errors with their codes and limits', async () => {
        publicSpies.post.mockRejectedValueOnce(refusedWith(400, {
            title: 'One or more validation errors occurred.',
            errors: { UserName: ['Too long.'], TermsAccepted: ['Accept the terms.'] },
            codes: { UserName: ['tooLong'], TermsAccepted: ['termsNotAccepted'] },
            limits: { UserName: 64 },
        }))

        const error = await UserService.register(validRegistration).catch((e: unknown) => e)

        expect((error as { fieldErrorDetails?: unknown }).fieldErrorDetails).toEqual({
            userName: [{ message: 'Too long.', code: 'tooLong', limit: 64 }],
            termsAccepted: [{ message: 'Accept the terms.', code: 'termsNotAccepted' }],
        })
    })

    it('keeps the termsChanged code of a refused registration', async () => {
        publicSpies.post.mockRejectedValueOnce(refusedWith(409, {
            code: 'termsChanged', message: 'The terms have changed. Read the new terms and accept them again.',
        }))

        const error = await UserService.register(validRegistration).catch((e: unknown) => e)

        expect(apiFieldErrors(error)).toBeNull()
        expect(apiErrorCode(error)).toBe('termsChanged')
    })

    it('gives no code for a refusal without one', async () => {
        publicSpies.post.mockRejectedValueOnce(refusedWith(500, {}))

        const error = await UserService.register(validRegistration).catch((e: unknown) => e)

        expect(error).toBeInstanceOf(Error)
        expect(apiErrorCode(error)).toBeUndefined()
    })
})

describe('UserService email verification', () => {
    it('sends only the code, for the signed-in user', async () => {
        axiosSpies.post.mockResolvedValueOnce({ data: { message: 'Email verified.' } })

        expect(await UserService.verifyEmail({ code: 'AB12CD' })).toEqual({ message: 'Email verified.' })
        expect(axiosSpies.post).toHaveBeenCalledWith('/auth/verify-email', { code: 'AB12CD' })
        expect(publicSpies.post).not.toHaveBeenCalled()
    })

    it('asks for a new code without a body, for the signed-in user', async () => {
        axiosSpies.post.mockResolvedValueOnce({ data: { message: 'Code sent.' } })

        expect(await UserService.resendVerification()).toEqual({ message: 'Code sent.' })
        expect(axiosSpies.post).toHaveBeenCalledWith('/auth/resend-verification')
        expect(publicSpies.post).not.toHaveBeenCalled()
    })

    it('keeps the code of a refused verification', async () => {
        axiosSpies.post.mockRejectedValueOnce(refusedWith(400, { message: 'Invalid code.', code: 'invalidCode' }))

        const error = await UserService.verifyEmail({ code: 'WRONG1' }).catch((e: unknown) => e)

        expect(apiErrorCode(error)).toBe('invalidCode')
    })
})

describe('UserService sign-up failures without a code', () => {
    const offline = () => new AxiosError('Network Error', 'ERR_NETWORK')

    it.each([
        ['register', () => { publicSpies.post.mockRejectedValueOnce(offline()); return UserService.register(validRegistration) }],
        ['verifyEmail', () => { axiosSpies.post.mockRejectedValueOnce(offline()); return UserService.verifyEmail({ code: 'AB12CD' }) }],
        ['resendVerification', () => { axiosSpies.post.mockRejectedValueOnce(offline()); return UserService.resendVerification() }],
    ])('%s says there is no connection', async (_name, call) => {
        expect(((await call().catch((e: unknown) => e)) as Error).message).toBe('No connection. Try again.')
    })

    it.each([
        ['verifyEmail', () => UserService.verifyEmail({ code: 'AB12CD' })],
        ['resendVerification', () => UserService.resendVerification()],
    ])('%s asks the user to sign in again on a 401 without a body', async (_name, call) => {
        axiosSpies.post.mockRejectedValueOnce(refusedWith(401, ''))
        expect(((await call().catch((e: unknown) => e)) as Error).message).toBe('Sign in again, then try again.')
    })

    it.each([
        ['register', 'Could not create the account. Try again.', () => { publicSpies.post.mockRejectedValueOnce(refusedWith(500, '')); return UserService.register(validRegistration) }],
        ['verifyEmail', 'Could not verify your email. Try again.', () => { axiosSpies.post.mockRejectedValueOnce(refusedWith(500, '')); return UserService.verifyEmail({ code: 'AB12CD' }) }],
        ['resendVerification', 'Could not send a new code. Try again.', () => { axiosSpies.post.mockRejectedValueOnce(refusedWith(500, '')); return UserService.resendVerification() }],
    ])('%s gives garge text for a failure with nothing to show', async (_name, text, call) => {
        expect(((await call().catch((e: unknown) => e)) as Error).message).toBe(text)
    })
})

describe('UserService.updatePreferences', () => {
    it('PUTs emailNotificationsEnabled with the price zone', async () => {
        axiosSpies.put.mockResolvedValueOnce({ data: {} })
        await UserService.updatePreferences('u1', { priceZone: 'NO2', emailNotificationsEnabled: false })
        expect(axiosSpies.put).toHaveBeenCalledWith('/users/u1/preferences', { priceZone: 'NO2', emailNotificationsEnabled: false })
    })

    it('surfaces the API message when Garge Security still needs an alert channel', async () => {
        const message = 'Garge Security is on for one of your sensors and needs push or email notifications. Turn Garge Security off first.'
        const axiosErr = new AxiosError('Conflict')
        axiosErr.response = {
            data: { code: 'security_needs_alert_channel', message },
            status: 409,
            statusText: 'Conflict',
            headers: {},
            config: { headers: {} } as never,
        }
        axiosSpies.put.mockRejectedValueOnce(axiosErr)

        await expect(UserService.updatePreferences('u1', { priceZone: 'NO2', emailNotificationsEnabled: false }))
            .rejects.toThrow(message)
    })
})

describe('UserService.getDataRetention', () => {
    it('GETs the data-retention endpoint and returns the preference', async () => {
        axiosSpies.get.mockResolvedValueOnce({ data: { optOut: true, optedOutAt: '2026-01-01T00:00:00Z' } })
        const result = await UserService.getDataRetention('u1')
        expect(axiosSpies.get).toHaveBeenCalledWith('/users/u1/data-retention')
        expect(result).toEqual({ optOut: true, optedOutAt: '2026-01-01T00:00:00Z' })
    })
})

describe('UserService.updateDataRetention', () => {
    it('PUTs optOut=true to opt out of retention', async () => {
        axiosSpies.put.mockResolvedValueOnce({ data: { optOut: true, optedOutAt: '2026-05-21T00:00:00Z' } })
        const result = await UserService.updateDataRetention('u1', true)
        expect(axiosSpies.put).toHaveBeenCalledWith('/users/u1/data-retention', { optOut: true })
        expect(result.optOut).toBe(true)
    })

    it('PUTs optOut=false to keep retention (clears the opt-out)', async () => {
        axiosSpies.put.mockResolvedValueOnce({ data: { optOut: false, optedOutAt: null } })
        const result = await UserService.updateDataRetention('u1', false)
        expect(axiosSpies.put).toHaveBeenCalledWith('/users/u1/data-retention', { optOut: false })
        expect(result.optedOutAt).toBeNull()
    })

    it('throws a friendly error when the request fails', async () => {
        axiosSpies.put.mockRejectedValueOnce(new Error('network down'))
        await expect(UserService.updateDataRetention('u1', true)).rejects.toThrow()
    })
})
