import { describe, it, expect, vi } from 'vitest';
import { render, act } from '@testing-library/react';
import PhoneView from '@/components/PhoneView';

describe('PhoneView', () => {
    it('takes focus from the opener and gives it back on close', () => {
        vi.useFakeTimers();
        const opener = document.createElement('button');
        document.body.appendChild(opener);
        opener.focus();

        const { getByRole, unmount } = render(<PhoneView label="Garage door"><p>Body</p></PhoneView>);
        const view = getByRole('dialog', { name: 'Garage door' });
        expect(document.activeElement).toBe(view);

        unmount();
        act(() => { vi.runAllTimers(); });
        expect(document.activeElement).toBe(opener);

        opener.remove();
        vi.useRealTimers();
    });

    it('leaves focus on a field that the view content focused', () => {
        function Field() {
            return <input aria-label="Phone" autoFocus />;
        }
        const { getByLabelText, unmount } = render(<PhoneView><Field /></PhoneView>);
        expect(document.activeElement).toBe(getByLabelText('Phone'));
        unmount();
    });
});
