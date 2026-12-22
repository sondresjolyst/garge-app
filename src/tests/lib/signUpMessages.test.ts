import { describe, it, expect } from 'vitest'
import { RESEND_ERROR_TEXT, VERIFY_ERROR_TEXT, emailVerificationErrorText, signUpFieldErrors } from '@/lib/signUpMessages'
import { refusal } from '@/tests/signUpRefusal'

describe('signUpFieldErrors', () => {
    it('gives garge text for each code with the limit filled in', async () => {
        const error = await refusal(400, {
            errors: {
                UserName: ['The API text.'],
                FirstName: ['The API text.'],
                Password: ['The API text.', 'The API text.'],
                Email: ['The API text.'],
            },
            codes: {
                UserName: ['tooLong'],
                FirstName: ['required'],
                Password: ['passwordTooShort', 'passwordRequiresDigit'],
                Email: ['invalidEmail'],
            },
            limits: { UserName: 64, Password: 8 },
        })

        expect(signUpFieldErrors(error)).toEqual({
            userName: ['Use 64 characters or fewer.'],
            firstName: ['Fill in this field.'],
            password: ['Use at least 8 characters.', 'Use at least one number (0-9).'],
            email: ['Enter a valid email.'],
        })
    })

    it('gives garge text for the consent codes and a taken username', async () => {
        const error = await refusal(400, {
            errors: { AgeConfirmed: ['x'], TermsAccepted: ['x'], UserName: ['x'] },
            codes: { AgeConfirmed: ['ageNotConfirmed'], TermsAccepted: ['termsNotAccepted'], UserName: ['userNameTaken'] },
        })

        expect(signUpFieldErrors(error)).toEqual({
            ageConfirmed: ['Confirm that you are 16 or older.'],
            termsAccepted: ['Accept the terms to create an account.'],
            userName: ['This username is taken. Choose another one.'],
        })
    })

    it('gives the fields the form sends without an input their own text for any code', async () => {
        const error = await refusal(400, {
            errors: { TermsVersion: ['x'], Locale: ['x'] },
            codes: { TermsVersion: ['required'], Locale: ['tooLong'] },
            limits: { Locale: 10 },
        })

        expect(signUpFieldErrors(error)).toEqual({
            termsVersion: ['The terms did not load correctly. Reload the page and try again.'],
            locale: ['Something went wrong with the form. Reload the page and try again.'],
        })
    })

    it('keeps the API text for a code garge has no text for, and for a limit the API leaves out', async () => {
        const error = await refusal(400, {
            errors: { Email: ['A new rule.'], LastName: ['At most 50.'] },
            codes: { Email: ['somethingNew'], LastName: ['tooLong'] },
        })

        expect(signUpFieldErrors(error)).toEqual({ email: ['A new rule.'], lastName: ['At most 50.'] })
    })

    it('is empty for a refusal without field errors', async () => {
        expect(signUpFieldErrors(await refusal(429, { message: 'Slow down.', code: 'tooManyRequests' }))).toEqual({})
    })
})

describe('emailVerificationErrorText', () => {
    it.each([
        ['invalidCode', 400, 'The code is wrong or has expired. Check the email or send a new code.'],
        ['alreadyVerified', 409, 'Your email is already verified.'],
        ['tooManyAttempts', 429, 'Too many wrong codes. Wait up to an hour for the code to expire, then send a new code.'],
        ['tooManyRequests', 429, 'Too many attempts. Try again later.'],
        ['tryAgain', 409, 'Something went wrong. Try again.'],
    ])('gives the verify text for %s', async (code, status, text) => {
        expect(emailVerificationErrorText(await refusal(status, { message: 'The API text.', code }), VERIFY_ERROR_TEXT, 'Fallback.')).toBe(text)
    })

    it.each([
        ['alreadyVerified', 409, 'Your email is already verified.'],
        ['tooManyAttempts', 429, 'Too many wrong codes. Wait up to an hour for the code to expire, then send a new code.'],
        ['tooManyRequests', 429, 'Too many requests. Try again later.'],
        ['tryAgain', 409, 'Something went wrong. Try again.'],
    ])('gives the resend text for %s', async (code, status, text) => {
        expect(emailVerificationErrorText(await refusal(status, { message: 'The API text.', code }), RESEND_ERROR_TEXT, 'Fallback.')).toBe(text)
    })

    it('gives garge text for a code field error', async () => {
        const error = await refusal(400, { errors: { Code: ['x'] }, codes: { Code: ['required'] } })
        expect(emailVerificationErrorText(error, VERIFY_ERROR_TEXT, 'Fallback.')).toBe('Enter the code from the email.')
    })

    it('keeps the API text for a code garge has no text for', async () => {
        expect(emailVerificationErrorText(await refusal(400, { message: 'The API text.', code: 'somethingNew' }), VERIFY_ERROR_TEXT, 'Fallback.')).toBe('The API text.')
    })

    it('gives the fallback for a failure that is not an error', () => {
        expect(emailVerificationErrorText('network down', VERIFY_ERROR_TEXT, 'Fallback.')).toBe('Fallback.')
    })
})
