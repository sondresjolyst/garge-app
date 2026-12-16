import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { resetTestMocks, toastSpies } from '@sjolystinnovation/app-kit/testing'

vi.mock('@sjolystinnovation/app-kit/toast', async () => (await import('@sjolystinnovation/app-kit/testing')).toastMock())

import PhotoUploader from '@/components/PhotoUploader'

const photo = { data: 'aGVsbG8=', contentType: 'image/png' }

function setup() {
    const service = { get: vi.fn(), upload: vi.fn(), remove: vi.fn(() => Promise.resolve()) }
    const onChange = vi.fn()
    render(<PhotoUploader photo={photo} service={service} parentId={7} alt="Bike" onChange={onChange} />)
    return { service, onChange }
}

describe('PhotoUploader delete', () => {
    beforeEach(resetTestMocks)

    it('asks before it deletes the photo', async () => {
        const { service } = setup()

        await userEvent.click(screen.getByTitle('Delete photo'))

        expect(screen.getByRole('alertdialog')).toBeInTheDocument()
        expect(screen.getByText('Are you sure you want to delete this photo?')).toBeInTheDocument()
        expect(service.remove).not.toHaveBeenCalled()
    })

    it('deletes the photo once the user confirms', async () => {
        const { service, onChange } = setup()

        await userEvent.click(screen.getByTitle('Delete photo'))
        await userEvent.click(screen.getByRole('button', { name: 'Delete' }))

        await waitFor(() => expect(service.remove).toHaveBeenCalledWith(7))
        expect(onChange).toHaveBeenCalledWith(null)
        expect(toastSpies.success).toHaveBeenCalledWith('Photo deleted')
        expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    })

    it('keeps the photo when the user cancels', async () => {
        const { service, onChange } = setup()

        await userEvent.click(screen.getByTitle('Delete photo'))
        await userEvent.click(screen.getByRole('button', { name: 'Cancel' }))

        expect(service.remove).not.toHaveBeenCalled()
        expect(onChange).not.toHaveBeenCalled()
        expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
        expect(screen.getByAltText('Bike')).toBeInTheDocument()
    })

    it('keeps the dialog closed and the photo when the delete fails', async () => {
        const { service, onChange } = setup()
        service.remove.mockRejectedValueOnce(new Error('nope'))

        await userEvent.click(screen.getByTitle('Delete photo'))
        await userEvent.click(screen.getByRole('button', { name: 'Delete' }))

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Failed to delete photo'))
        expect(onChange).not.toHaveBeenCalled()
        expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument()
    })
})
