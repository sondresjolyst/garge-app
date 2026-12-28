import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

export default defineConfig({
    plugins: [react()],
    test: {
        environment: 'jsdom',
        globals: true,
        setupFiles: ['./src/tests/setup.ts'],
        include: ['src/tests/**/*.test.{ts,tsx}'],
        // Longer than the five second asyncUtilTimeout in setup.ts, so a waitFor that gives up reports its assertion.
        testTimeout: 10000,
    },
    resolve: {
        alias: {
            '@': resolve(__dirname, './src'),
        },
    },
})
