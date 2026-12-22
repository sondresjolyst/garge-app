import { test, expect, type Page } from '@playwright/test'
import { mockSession, regularUser } from './helpers/auth'

const API = 'http://localhost:5999/api'

// The terms page answers with terms.version, which a test can change.
const terms = { version: 'v1' }

async function mockTerms(page: Page) {
    terms.version = 'v1'
    await page.route(`${API}/content/legal/terms**`, route => {
        const version = terms.version
        return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ version, content: '' }) })
    })
}

async function fillForm(page: Page) {
    await page.getByPlaceholder('username').fill('ada')
    await page.getByPlaceholder('First').fill('Ada')
    await page.getByPlaceholder('Last').fill('Lovelace')
    await page.getByPlaceholder('you@example.com').fill('ada@example.com')
    await page.getByPlaceholder('••••••••').fill('Sup3r!secret')
    await page.getByRole('checkbox').nth(0).check()
    await page.getByRole('checkbox').nth(1).check()
}

test.describe('Register', () => {
    test.beforeEach(async ({ page }) => {
        await mockTerms(page)
        await page.goto('/register')
        await page.waitForLoadState('networkidle')
    })

    test('sends the consents and shows field errors in garge text', async ({ page }) => {
        let body: unknown
        await page.route(`${API}/auth/register`, route => {
            body = route.request().postDataJSON()
            return route.fulfill({
                status: 400,
                contentType: 'application/problem+json',
                body: JSON.stringify({
                    title: 'One or more validation errors occurred.',
                    errors: { UserName: ['The API text.'], TermsVersion: ['The API text.'] },
                    codes: { UserName: ['tooLong'], TermsVersion: ['required'] },
                    limits: { UserName: 64 },
                }),
            })
        })
        await fillForm(page)
        await page.getByRole('button', { name: 'Create account' }).click()

        await expect(page.getByText('Use 64 characters or fewer.')).toBeVisible()
        await expect(page.locator('form').getByRole('alert')).toHaveText('The terms did not load correctly. Reload the page and try again.')
        expect(body).toEqual({
            userName: 'ada', firstName: 'Ada', lastName: 'Lovelace', email: 'ada@example.com', password: 'Sup3r!secret',
            ageConfirmed: true, termsAccepted: true, termsVersion: 'v1', locale: 'en',
        })
    })

    test('asks for the new terms on termsChanged and sends their version next', async ({ page }) => {
        const versions: string[] = []
        await page.route(`${API}/auth/register`, route => {
            versions.push((route.request().postDataJSON() as { termsVersion: string }).termsVersion)
            terms.version = 'v2'
            return route.fulfill({ status: 409, contentType: 'application/json', body: JSON.stringify({ message: 'The API text.', code: 'termsChanged' }) })
        })
        await fillForm(page)
        await page.getByRole('button', { name: 'Create account' }).click()

        await expect(page.locator('form').getByRole('alert')).toHaveText('The terms have changed. Read the new terms and accept them again.')
        await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked()
        await page.getByRole('checkbox').nth(1).check()
        await page.getByRole('button', { name: 'Create account' }).click()
        await expect.poll(() => versions).toEqual(['v1', 'v2'])
    })
})

async function mockProfileApi(page: Page) {
    await page.route(`${API}/**`, route => {
            const url = route.request().url()
            const body = url.includes('/profile')
                ? { email: regularUser.email, firstName: 'Ada', lastName: 'Lovelace', emailConfirmed: false, priceZone: 'NO2', features: [] }
                : url.includes('capacity') ? { capacity: 4, used: 0, bypass: false, canClaim: true }
                    : /sensors|switches|groups/.test(url) ? [] : {}
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(body) })
        })
}

test.describe('Profile email verification', () => {
    test.beforeEach(async ({ page }) => {
        await mockSession(page, regularUser)
        await mockProfileApi(page)
    })

    test('fills in the code from the link, verifies it and signs out', async ({ page }) => {
        let body: unknown
        await page.route(`${API}/auth/verify-email`, route => {
            body = route.request().postDataJSON()
            return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ message: 'Email verified.' }) })
        })
        await page.goto('/profile?email=other%40example.com&code=AB12CD')

        await expect(page.getByPlaceholder('Verification code')).toHaveValue('AB12CD')
        // The code is in the input, so the address drops it and a reload does not bring it back.
        await expect(page).toHaveURL(/\/profile$/)
        await page.getByRole('button', { name: 'Confirm', exact: true }).click()

        await expect(page).toHaveURL(/\/login(\?|$)/)
        await expect(page.getByText('Your email is verified. Sign in again to continue.')).toBeVisible()
        expect(body).toEqual({ code: 'AB12CD' })
        const cookies = await page.context().cookies()
        expect(cookies.find(c => c.name === 'next-auth.session-token')).toBeUndefined()
    })

    test('shows garge text when a new code is refused', async ({ page }) => {
        let hadBody = true
        await page.route(`${API}/auth/resend-verification`, route => {
            hadBody = route.request().postData() !== null
            return route.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ message: 'The API text.', code: 'tooManyRequests' }) })
        })
        await page.goto('/profile')

        await page.getByRole('button', { name: 'Resend confirmation email' }).click()

        await expect(page.getByText('Too many requests. Try again later.')).toBeVisible()
        expect(hadBody).toBe(false)
    })
})

test.describe('Email link for a signed-out visitor', () => {
    test('keeps the code through sign-in', async ({ page }) => {
        await mockProfileApi(page)
        await page.goto('/profile?email=ada%40example.com&code=AB12CD')

        await expect(page).toHaveURL(/\/login\?callbackUrl=/)
        expect(new URL(page.url()).searchParams.get('callbackUrl')).toBe('/profile?email=ada%40example.com&code=AB12CD')
        await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible()

        // Signed in now, the login page goes back to the page in callbackUrl.
        await mockSession(page, regularUser)
        await page.reload()

        await expect(page.getByPlaceholder('Verification code')).toHaveValue('AB12CD')
        await expect(page).toHaveURL(/\/profile$/)
    })

    test('ignores a callbackUrl to another site', async ({ page }) => {
        await mockProfileApi(page)
        await mockSession(page, regularUser)
        await page.goto('/login?callbackUrl=%2F%2Fevil.com')

        await expect(page).toHaveURL(/localhost:\d+\/profile$/)
    })
})
