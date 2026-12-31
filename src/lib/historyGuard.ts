import { isTrackedPage } from '@/lib/marketingPages';

type GuardedWindow = Pick<Window, 'history' | 'location'>;

const guarded = new WeakSet<History>();

/**
 * Turns every client navigation to a page off the allowlist into a full page load. The marketing tags send a page
 * view as soon as the address changes, before the app can stop them, so the new page has to load without them.
 */
export function guardHistory(win: GuardedWindow = window): void {
    const { history, location } = win;
    if (guarded.has(history)) return;
    guarded.add(history);
    for (const method of ['pushState', 'replaceState'] as const) {
        const original = history[method];
        history[method] = function (this: History, data: unknown, unused: string, url?: string | URL | null) {
            if (url !== undefined && url !== null) {
                const next = new URL(String(url), location.href);
                if (next.origin === location.origin && !isTrackedPage(next.pathname, next.searchParams)) {
                    if (method === 'pushState') location.assign(next.href);
                    else location.replace(next.href);
                    return;
                }
            }
            original.call(this, data, unused, url);
        };
    }
}
