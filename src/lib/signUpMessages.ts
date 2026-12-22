import { errorText, fieldErrorTexts, type StatusMessages } from '@sjolystinnovation/app-kit/api';
import type { FieldErrors } from '@/lib/errors';

/** Garge's text for each field error code of the sign-up. `{max}` becomes the field's limit. */
export const SIGN_UP_FIELD_TEXT = {
    required: 'Fill in this field.',
    invalidEmail: 'Enter a valid email.',
    tooLong: 'Use {max} characters or fewer.',
    tooShort: 'Use at least {max} characters.',
    invalidUserName: 'Username can only use letters A-Z, digits and - . _ +.',
    userNameTaken: 'This username is taken. Choose another one.',
    passwordTooShort: 'Use at least {max} characters.',
    passwordRequiresDigit: 'Use at least one number (0-9).',
    passwordRequiresLower: 'Use at least one lowercase letter (a-z).',
    passwordRequiresUpper: 'Use at least one uppercase letter (A-Z).',
    passwordRequiresNonAlphanumeric: 'Use at least one symbol, such as ! or #.',
    passwordRequiresUniqueChars: 'Use more different characters.',
    weakPassword: 'Choose a stronger password.',
    ageNotConfirmed: 'Confirm that you are 16 or older.',
    termsNotAccepted: 'Accept the terms to create an account.',
};

/** Fields the form sends without an input. Any error on them has this text. */
const HIDDEN_FIELD_TEXT: Record<string, string> = {
    termsVersion: 'The terms did not load correctly. Reload the page and try again.',
    locale: 'Something went wrong with the form. Reload the page and try again.',
};

/** Garge's text for each sign-up refusal that is not about one field. */
export const SIGN_UP_ERROR_TEXT = {
    termsChanged: 'The terms have changed. Read the new terms and accept them again.',
    tooManyRequests: 'Too many attempts. Try again later.',
    signUpRefused: 'We could not create the account. Check your details and try again.',
};

/** Garge's text for a failed call with no code of its own, by status. 0 is no answer at all. */
export const SIGN_UP_STATUS_TEXT: StatusMessages = {
    0: 'No connection. Try again.',
    401: 'Sign in again, then try again.',
};

/** Garge's text for a code field error on email verification. */
const VERIFY_CODE_FIELD_TEXT = {
    required: 'Enter the code from the email.',
};

const TOO_MANY_ATTEMPTS = 'Too many wrong codes. Wait up to an hour for the code to expire, then send a new code.';

/** Garge's text for each refusal of email verification. */
export const VERIFY_ERROR_TEXT = {
    invalidCode: 'The code is wrong or has expired. Check the email or send a new code.',
    alreadyVerified: 'Your email is already verified.',
    tooManyAttempts: TOO_MANY_ATTEMPTS,
    tooManyRequests: 'Too many attempts. Try again later.',
    tryAgain: 'Something went wrong. Try again.',
};

/** Garge's text for each refusal of a new code. */
export const RESEND_ERROR_TEXT = {
    alreadyVerified: 'Your email is already verified.',
    tooManyAttempts: TOO_MANY_ATTEMPTS,
    tooManyRequests: 'Too many requests. Try again later.',
    tryAgain: 'Something went wrong. Try again.',
};

/** The sign-up's field errors in garge's text, keyed by field in camelCase. */
export function signUpFieldErrors(error: unknown): FieldErrors {
    const texts = fieldErrorTexts(error, SIGN_UP_FIELD_TEXT);
    for (const field of Object.keys(texts)) {
        if (Object.hasOwn(HIDDEN_FIELD_TEXT, field)) texts[field] = [HIDDEN_FIELD_TEXT[field]];
    }
    return texts;
}

/** The text for a failed verify or resend. Code field errors come first, then the refusal's code. */
export function emailVerificationErrorText(error: unknown, errors: object, fallback: string): string {
    const codeErrors = Object.values(fieldErrorTexts(error, VERIFY_CODE_FIELD_TEXT)).flat();
    if (codeErrors.length > 0) return codeErrors.join(' ');
    return errorText(error, errors, fallback);
}
