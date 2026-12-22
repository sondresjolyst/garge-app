import { z } from 'zod';
import { passwordSchema } from '@sjolystinnovation/app-kit/validation';

/** The new-password rule the API enforces, in garge's wording. AppKit.Auth also caps the length at 128. */
export const gargePasswordStrings = {
    tooShort: 'Use at least 8 characters.',
    lowercase: 'Use at least one lowercase letter (a-z).',
    uppercase: 'Use at least one uppercase letter (A-Z).',
    digit: 'Use at least one number (0-9).',
};

export const gargePasswordSchema = passwordSchema(gargePasswordStrings).max(128, 'Use 128 characters or fewer.');

/** Validation rules for the registration form, for its live feedback and its submit check. */
// The limits match the sign-up of AppKit.Auth. The username characters are Identity's defaults without @, which AppKit.Auth refuses.
export const registerSchema = z.object({
    firstName: z
        .string()
        .min(1, { message: 'First Name is required.' })
        .max(50, { message: 'First Name must be at most 50 characters long.' })
        .trim(),
    lastName: z
        .string()
        .min(1, { message: 'Last Name is required.' })
        .max(50, { message: 'Last Name must be at most 50 characters long.' })
        .trim(),
    userName: z
        .string()
        .min(3, { message: 'Username must be at least 3 characters long.' })
        .max(64, { message: 'Username must be at most 64 characters long.' })
        .regex(/^[A-Za-z0-9._+-]*$/, { message: 'Username can only use letters A-Z, digits and - . _ +.' })
        .trim(),
    email: z
        .string()
        .email({ message: 'Enter a valid email.' })
        .max(200, { message: 'Email must be at most 200 characters long.' })
        .trim(),
    password: gargePasswordSchema,
});

export type RegisterInput = z.infer<typeof registerSchema>;

