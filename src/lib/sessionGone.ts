/**
 * Asks next-auth's session endpoint whether the session is gone. `getSession` returns null both when
 * there is no session and when the request fails, for example while a phone wakes and its network
 * is not back yet. Only an answer from the server that holds no session counts as gone.
 */
export async function sessionGone(): Promise<boolean> {
    try {
        const response = await fetch('/api/auth/session', { cache: 'no-store' });
        if (!response.ok) return false;
        const body: unknown = await response.json();
        return body === null || (typeof body === 'object' && Object.keys(body).length === 0);
    } catch {
        return false;
    }
}
