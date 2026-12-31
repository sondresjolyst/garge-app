/**
 * The public pages the marketing tools may run on. The tools read the full URL, so sign-in, password
 * reset, payment returns, the signed-in app and admin stay out, and so does any page added later until
 * it is listed here.
 */
const TRACKED_PATHS = new Set(['/', '/contact', '/cookies', '/privacy', '/terms', '/en/help', '/no/help']);

/** The query parameters an ad click adds. Any other parameter could carry something private, so the tools stay off. */
const AD_CLICK_PARAMS = new Set([
    'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content',
    'fbclid', 'ttclid', 'gclid', 'gbraid', 'wbraid',
]);

/** Whether the marketing tools may see this URL. */
export function isTrackedPage(pathname: string | null, search: URLSearchParams | null): boolean {
    if (pathname === null || !TRACKED_PATHS.has(pathname)) return false;
    return [...(search?.keys() ?? [])].every(key => AD_CLICK_PARAMS.has(key));
}
