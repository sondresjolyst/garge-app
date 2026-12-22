import { AxiosError, AxiosHeaders } from 'axios'
import { request } from '@sjolystinnovation/app-kit/api'

/** The error app-kit's sign-up calls throw when the API answers with this status and body. */
export async function refusal(status: number, data: unknown): Promise<unknown> {
    const failed = new AxiosError('refused', String(status), undefined, undefined,
        { status, statusText: '', headers: {}, config: { headers: new AxiosHeaders() }, data })
    return request(() => Promise.reject(failed), 'Failed').catch((e: unknown) => e)
}
