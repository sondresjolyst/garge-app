// The `/vitest` entry point registers the matchers and augments vitest's
// `Assertion` type, so `toBeInTheDocument` and friends typecheck as well as run.
import '@testing-library/jest-dom/vitest'
import { configure } from '@testing-library/react'
import { afterAll } from 'vitest'

// The API client refuses to start without it, as it does in a real build.
process.env.NEXT_PUBLIC_API_URL = 'http://api.test/api'

// The device drawer is a large component. On a busy test runner it can take longer than the
// default second to render, so the findBy and waitFor queries wait up to five seconds for it.
configure({ asyncUtilTimeout: 5000 })

// A phone view that closes keeps a one second fallback timer until the step back lands. Finish that
// step before the file ends, or the timer fires after the test window is gone.
afterAll(async () => {
    // Files that run in the node environment have no window.
    if (typeof window === 'undefined') return
    window.dispatchEvent(new PopStateEvent('popstate'))
    await new Promise((resolve) => setTimeout(resolve, 0))
})
