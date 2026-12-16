import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { act, render, screen, waitFor } from '@testing-library/react'
import { makeSession, navigation, resetTestMocks, setSession } from '@sjolystinnovation/app-kit/testing'
import { SESSION_ERRORS } from '@sjolystinnovation/app-kit/session'

vi.mock('next/navigation', async () => (await import('@sjolystinnovation/app-kit/testing')).nextNavigationMock())
vi.mock('next-auth/react', async () => (await import('@sjolystinnovation/app-kit/testing')).nextAuthMock())
vi.mock('@/components/SessionGuard', () => ({ default: () => null }))
vi.mock('@/app/DeviceDashboard', () => ({ default: () => <p>dashboard</p> }))
vi.mock('@/app/MarketingPage', () => ({ default: () => <p>marketing</p> }))

import HomePage from '@/app/page'

describe('home page', () => {
    beforeEach(() => {
        resetTestMocks()
        navigation.pathname = '/'
    })

    it('shows the marketing page to a signed-out visitor', async () => {
        render(<HomePage />)

        expect(await screen.findByText('marketing')).toBeInTheDocument()
        expect(navigation.router.replace).not.toHaveBeenCalled()
    })

    it('shows the dashboard to a signed-in user', () => {
        setSession(makeSession({ roles: [] }))
        render(<HomePage />)

        expect(screen.getByText('dashboard')).toBeInTheDocument()
        expect(navigation.router.replace).not.toHaveBeenCalled()
    })

    it('waits instead of showing the marketing page when the app starts with no network', async () => {
        const fetch = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
        render(<HomePage />)

        await waitFor(() => expect(fetch).toHaveBeenCalled())
        await act(async () => {})
        expect(screen.queryByText('marketing')).not.toBeInTheDocument()
        expect(screen.queryByText('dashboard')).not.toBeInTheDocument()
        vi.restoreAllMocks()
    })

    describe('when the session read fails as the phone wakes', () => {
        afterEach(() => vi.restoreAllMocks())

        it('keeps the dashboard while the server cannot be asked', async () => {
            const fetch = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('Failed to fetch'))
            setSession(makeSession({ roles: [] }))
            const view = render(<HomePage />)

            setSession(null)
            view.rerender(<HomePage />)

            await waitFor(() => expect(fetch).toHaveBeenCalled())
            await act(async () => {})
            expect(screen.getByText('dashboard')).toBeInTheDocument()
            expect(screen.queryByText('marketing')).not.toBeInTheDocument()
        })

        it('shows the marketing page once the server confirms the session is gone', async () => {
            vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}', { status: 200 }))
            setSession(makeSession({ roles: [] }))
            const view = render(<HomePage />)

            setSession(null)
            view.rerender(<HomePage />)

            expect(await screen.findByText('marketing')).toBeInTheDocument()
        })
    })

    it.each(Object.values(SESSION_ERRORS))('sends a visitor whose session ended with %s to the login page', async (error) => {
        setSession(makeSession({ roles: [], error }))
        render(<HomePage />)

        await waitFor(() => expect(navigation.router.replace).toHaveBeenCalledWith('/login'))
        expect(screen.queryByText('dashboard')).not.toBeInTheDocument()
    })
})
