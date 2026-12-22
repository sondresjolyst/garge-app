import { describe, it, expect } from 'vitest'
import { safeCallback } from '@/lib/safeCallback'

describe('safeCallback', () => {
    it.each([
        ['/profile?code=AB12CD', '/profile?code=AB12CD'],
        ['/profile?email=a%40b.no&code=AB12CD#top', '/profile?email=a%40b.no&code=AB12CD#top'],
        ['/automations', '/automations'],
        ['/%2F%2Fevil.com', '/%2F%2Fevil.com'],
        ['/%5Cevil.com', '/%5Cevil.com'],
    ])('keeps the path on this site %s', (value, expected) => {
        expect(safeCallback(value)).toBe(expected)
    })

    it.each([
        ['//evil.com'],
        ['//evil.com/profile'],
        ['/\\evil.com'],
        ['/\\/evil.com'],
        ['/\t/evil.com'],
        ['/\n/evil.com'],
        ['/.//evil.com'],
        ['/..//evil.com'],
        ['https://evil.com'],
        ['https://evil.com/profile'],
        ['javascript:alert(1)'],
        ['JavaScript:alert(1)'],
        ['%2F%2Fevil.com'],
        ['%2Fprofile'],
        ['profile'],
        ['/login'],
        ['/login?callbackUrl=/login'],
        ['/login/'],
        [''],
        [null],
        [undefined],
    ])('gives /profile for %j', value => {
        expect(safeCallback(value)).toBe('/profile')
    })
})
