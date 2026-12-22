import { errorText, fieldErrorTexts } from '@sjolystinnovation/app-kit/api';
import type { FieldErrors } from '@/lib/errors';

/** Garge's text for each field error code of the sign-up. `{max}` becomes the field's limit. */
export const SIGN_UP_FIELD_TEXT = {
    required: 'Fill in this field.',
    invalidEmail: 'Enter a valid email.',
    tooLong: 'Use {max} characters or fewer.',
    tooShort: 'Use at least {max} characters.',
    invalidUserName: 'Username can only use letters A-Z, digits and - . _ @ +.',
    userNameTaken: 'This username is taken. Choose another one.',
    passwordTooShort: 'Be at least {max} characters long.',
    passwordRequiresDigit: 'Contain at least one number (0-9).',
    passwordRequiresLower: 'Contain at least one lowercase letter (a-z).',
    passwordRequiresUpper: 'Contain at least one uppercase letter (A-Z).',
    passwordRequiresNonAlphanumeric: 'Contain at least one symbol, such as ! or #.',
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
    tooManyRequests: 'Too many attempts. Wait a few minutes and try again.',
    signUpRefused: 'We could not create the account. Check your details and try again.',
};

/** Garge's text for a code field error on email verification. */
export const VERIFY_CODE_FIELD_TEXT = {
    required: 'Enter the code from the email.',
    tooLong: 'The code is too long. Check the email and try again.',
    tooShort: 'The code is too short. Check the email and try again.',
};

/** Garge's text for each refusal of email verification and of a new code. */
export const EMAIL_VERIFICATION_ERROR_TEXT = {
    invalidCode: 'The code is wrong or has expired. Check the email or send a new code.',
    alreadyVerified: 'Your email is already verified.',
    tooManyAttempts: 'Too many wrong codes. Send a new code and try again.',
    tooManyRequests: 'You asked for a new code too often. Wait a few minutes and try again.',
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
export function emailVerificationErrorText(error: unknown, fallback: string): string {
    const codeErrors = Object.values(fieldErrorTexts(error, VERIFY_CODE_FIELD_TEXT)).flat();
    if (codeErrors.length > 0) return codeErrors.join(' ');
    return errorText(error, EMAIL_VERIFICATION_ERROR_TEXT, fallback);
}
