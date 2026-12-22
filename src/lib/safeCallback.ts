const FALLBACK = '/profile';
const BASE = 'https://x.invalid';

/** Whether a value starts like a link to another site, such as `//evil.com` or `/\evil.com`. */
const otherSite = (value: string) => value.startsWith('//') || value.startsWith('/\\');

/**
 * The page to open after sign-in: the path, query and hash of `value` when it is a path on this
 * site. Anything else, and the login page itself, gives /profile.
 */
export function safeCallback(value: string | null | undefined): string {
    if (!value || !value.startsWith('/') || otherSite(value)) return FALLBACK;
    let url: URL;
    try {
        url = new URL(value, BASE);
    } catch {
        return FALLBACK;
    }
    if (url.origin !== BASE || url.pathname === '/login' || url.pathname.startsWith('/login/')) return FALLBACK;
    const path = url.pathname + url.search + url.hash;
    // A path such as /.//evil.com resolves to //evil.com, which a browser reads as another site.
    return otherSite(path) ? FALLBACK : path;
}
