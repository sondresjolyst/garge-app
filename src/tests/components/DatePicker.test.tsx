import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import DatePicker from '@/components/DatePicker'

describe('DatePicker', () => {
    it('opens the calendar without a phone keyboard and returns the picked day', () => {
        const onChange = vi.fn()
        render(<DatePicker id="when" value="2026-12-10" onChange={onChange} />)
        const input = screen.getByRole('textbox')
        expect(input).toHaveAttribute('inputmode', 'none')
        expect(input).toHaveValue('10.12.2026')

        fireEvent.click(input)
        fireEvent.click(screen.getByRole('gridcell', { name: /15\. desember 2026/ }))

        expect(onChange).toHaveBeenCalledWith('2026-12-15')
    })
})
