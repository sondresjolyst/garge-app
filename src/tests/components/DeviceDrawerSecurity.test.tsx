import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, fireEvent, waitFor, within, act } from '@testing-library/react'
import { toastSpies, resetTestMocks } from '@sjolystinnovation/app-kit/testing'

const { getSensorSecurity, updateSensorSecurity, disableSensorSecurity, useFeature } = vi.hoisted(() => ({
    getSensorSecurity: vi.fn(),
    updateSensorSecurity: vi.fn(),
    disableSensorSecurity: vi.fn(() => Promise.resolve()),
    useFeature: vi.fn(),
}))

vi.mock('@/services/sensorService', () => ({
    default: {
        getMultipleSensorsData: vi.fn(() => Promise.resolve({ data: [], totalCount: 0 })),
        updateCustomName: vi.fn(() => Promise.resolve({})),
        updateVoltageThresholds: vi.fn(() => Promise.resolve({})),
        clearVoltageThresholds: vi.fn(() => Promise.resolve()),
        getSensorSecurity,
        updateSensorSecurity,
        disableSensorSecurity,
    },
}))
vi.mock('@/services/automationService', () => ({
    default: {},
}))
vi.mock('@/services/sensorPhotoService', () => ({
    default: { get: vi.fn(() => Promise.resolve(null)) },
}))
vi.mock('@/hooks/useFeature', () => ({ useFeature }))
vi.mock('@/components/ActivitiesSection', () => ({ default: () => null }))
vi.mock('sonner', async () => (await import('@sjolystinnovation/app-kit/testing')).toastMock())
vi.mock('next/dynamic', () => ({ default: () => () => null }))

import DeviceDrawer from '@/app/DeviceDrawer'
import type { UnifiedDevice } from '@/app/DeviceDashboard'
import type { SensorSecurity } from '@/services/sensorService'
// What app-kit's request throws when the API refuses with a code.
const refusal = (message: string, errorCode: string) => Object.assign(new Error(message), { errorCode })

function makeVoltage(): UnifiedDevice {
    return {
        kind: 'sensor',
        id: 7,
        displayName: 'Bike battery',
        type: 'voltage',
        latestValue: 12.3,
        isActive: true,
        rawSensor: {
            id: 7,
            name: 'garge_a1b2c3d4e5f6_voltage',
            type: 'voltage',
            role: 'voltage',
            customName: 'Bike battery',
            defaultName: 'Voltage',
            registrationCode: 'x',
            parentName: 'garge_a1b2c3d4e5f6',
            warningVoltage: null,
            criticalVoltage: null,
        },
    }
}

function makeSecurity(overrides: Partial<SensorSecurity> = {}): SensorSecurity {
    return {
        sensorId: 7,
        enabled: false,
        state: 'off',
        reason: null,
        capable: true,
        enforcingRule: { id: 3, targetId: 11, targetName: 'Charger', condition: '<', threshold: 12.2 },
        isOwner: true,
        ...overrides,
    }
}

async function findCard(): Promise<HTMLElement> {
    const heading = await screen.findByRole('heading', { name: 'Garge Security' })
    return heading.closest('.rounded-2xl') as HTMLElement
}

beforeEach(resetTestMocks)
beforeEach(() => {
    vi.clearAllMocks()
    useFeature.mockReturnValue(true)
    getSensorSecurity.mockResolvedValue(makeSecurity())
})

afterEach(() => {
    vi.useRealTimers()
})

// Waits for the pending state, then lets React run its effects, so the 60 second poll timer exists
// before a test moves the fake clock.
const pollingStarted = async () => {
    await screen.findByText('Turns on at the sensor\'s next check-in, within about an hour.')
    await act(async () => {})
}

describe('DeviceDrawer Garge Security', () => {
    it('renders nothing when the user does not have the feature', async () => {
        useFeature.mockReturnValue(false)
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        await screen.findByRole('heading', { name: 'Voltage color thresholds' })

        expect(screen.queryByText(/Garge Security/)).not.toBeInTheDocument()
        expect(getSensorSecurity).not.toHaveBeenCalled()
    })

    it('disables the toggle and links to a charging preset when no charging automation exists', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enforcingRule: null }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        expect(await screen.findByRole('switch', { name: 'Turn on Garge Security' })).toBeDisabled()
        expect(screen.getByText('Requires a charging automation.')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Create charging automation' }))
            .toHaveAttribute('href', '/automations?sensorId=7&preset=charging')
    })

    it.each(['<', '<='])('turns on with a "%s" charging automation', async condition => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enforcingRule: { id: 3, targetId: 11, targetName: 'Charger', condition, threshold: 12.2 } }))
        updateSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' }))
        const onSecurityChange = vi.fn()
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} onSecurityChange={onSecurityChange} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(updateSensorSecurity).toHaveBeenCalledWith(7, { enabled: true }))
        await waitFor(() => expect(toastSpies.success).toHaveBeenCalledWith('Garge Security turned on'))
        expect(onSecurityChange).toHaveBeenCalledWith(7, { enabled: true, state: 'pending' })
        expect(screen.getByRole('switch', { name: 'Turn off Garge Security' })).toHaveAttribute('aria-checked', 'true')
    })

    it('offers no way to change the alert threshold', async () => {
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const card = await findCard()

        expect(within(card).getByText('Alerts you if this sensor stops checking in.')).toBeInTheDocument()
        expect(within(card).queryByRole('spinbutton')).not.toBeInTheDocument()
    })

    it('turns off via the toggle', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'armed' }))
        const onSecurityChange = vi.fn()
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} onSecurityChange={onSecurityChange} />)

        fireEvent.click(await screen.findByRole('switch', { name: 'Turn off Garge Security' }))

        await waitFor(() => expect(disableSensorSecurity).toHaveBeenCalledWith(7))
        expect(onSecurityChange).toHaveBeenCalledWith(7, { enabled: false, state: 'off' })
        await waitFor(() => expect(toastSpies.success).toHaveBeenCalledWith('Garge Security turned off'))
        expect(screen.getByRole('switch', { name: 'Turn on Garge Security' })).toHaveAttribute('aria-checked', 'false')
    })

    it.each<[Partial<SensorSecurity>, string]>([
        [{ state: 'pending', reason: 'awaiting_wake' }, 'Turns on at the sensor\'s next check-in, within about an hour.'],
        [{ state: 'pending', reason: 'firmware_too_old' }, 'This sensor needs a firmware update before Garge Security can turn on.'],
        [{ state: 'paused_low_battery', reason: 'low_battery' }, 'Paused because the battery is below its charging level. Resumes once it\'s charged.'],
        [{ state: 'offline' }, 'The sensor has been offline for over a week. Garge Security resumes when it reconnects.'],
    ])('shows the copy for %o', async (overrides, copy) => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, ...overrides }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        expect(await screen.findByText(copy)).toBeInTheDocument()
    })

    // A firmware update cannot make an ADS-less board take settings, so the toggle is
    // not offered and the copy says what is actually wrong.
    it('offers no toggle and says the hardware is unsupported', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ capable: false }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        expect(await screen.findByText("This sensor's hardware does not support Garge Security.")).toBeInTheDocument()
        expect(screen.queryByRole('switch', { name: 'Turn on Garge Security' })).not.toBeInTheDocument()
        expect(screen.queryByRole('link', { name: 'Create charging automation' })).not.toBeInTheDocument()
    })

    // Both reasons to withhold the toggle at once: the CTA must not appear, since no
    // charging automation can make this hardware work.
    it('offers no charging CTA when the hardware is unsupported and no rule exists', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ capable: false, enforcingRule: null }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        expect(await screen.findByText("This sensor's hardware does not support Garge Security.")).toBeInTheDocument()
        expect(screen.queryByRole('link', { name: 'Create charging automation' })).not.toBeInTheDocument()
        expect(screen.queryByText('Requires a charging automation.')).not.toBeInTheDocument()
    })

    // The bridge can learn the hardware between the load and the click.
    it('stops offering the toggle when the API refuses for unsupported hardware', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ capable: null }))
        updateSensorSecurity.mockRejectedValue(refusal('Not supported.', 'unsupported_hardware'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith("This sensor's hardware does not support Garge Security"))
        await waitFor(() => expect(screen.queryByRole('switch')).not.toBeInTheDocument())
        expect(screen.getByText("This sensor's hardware does not support Garge Security.")).toBeInTheDocument()
    })

    // Unknown is a device the bridge has not heard from, not one known to be incapable.
    it('still offers the toggle when the capability is unknown', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ capable: null }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        expect(await screen.findByRole('switch', { name: 'Turn on Garge Security' })).toBeInTheDocument()
    })

    // Somebody who turned it on before the bridge knew better still needs a way out.
    it('keeps the toggle when it is already on and the hardware is unsupported', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, capable: false, state: 'pending', reason: 'firmware_too_old' }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        expect(await screen.findByRole('switch', { name: 'Turn off Garge Security' })).toBeInTheDocument()
        expect(screen.getByText("This sensor's hardware does not support Garge Security.")).toBeInTheDocument()
        expect(screen.queryByText('This sensor needs a firmware update before Garge Security can turn on.')).not.toBeInTheDocument()
    })

    // The owner still has it on, so a viewer must not be told the panel is inert.
    it('shows the On badge to a non-owner when it is on and the hardware is unsupported', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, capable: false, isOwner: false, state: 'pending', reason: 'firmware_too_old' }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const card = await findCard()
        expect(within(card).getByText('On')).toBeInTheDocument()
        expect(within(card).queryByRole('switch')).not.toBeInTheDocument()
    })

    it('shows a specific toast and stays off when the API requires a charging automation', async () => {
        updateSensorSecurity.mockRejectedValue(refusal('Add a charging automation first.', 'charging_automation_required'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Create a charging automation for this sensor first'))
        expect(screen.getByRole('switch', { name: 'Turn on Garge Security' })).toHaveAttribute('aria-checked', 'false')
        expect(screen.getByRole('link', { name: 'Create charging automation' })).toBeInTheDocument()
    })

    // The API refuses a charging threshold that cannot produce a usable battery floor,
    // so the toggle must say what to change rather than just "failed to save".
    it('tells the user to fix the charging threshold when the API refuses it', async () => {
        updateSensorSecurity.mockRejectedValue(refusal('Out of range.', 'invalid_charging_threshold'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Set your charging automation to a normal battery voltage first'))
        expect(screen.getByRole('switch', { name: 'Turn on Garge Security' })).toHaveAttribute('aria-checked', 'false')
    })

    it('tells the user to turn on notifications when there is no alert channel', async () => {
        updateSensorSecurity.mockRejectedValue(refusal('No alert channel.', 'no_alert_channel'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Turn on push or email notifications in your profile first'))
    })

    it('tells the user to turn the sensor on when the API refuses a turned off sensor', async () => {
        updateSensorSecurity.mockRejectedValue(refusal('Turn this sensor on before you turn on Garge Security.', 'sensor_off'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Turn this sensor on in your profile first'))
        expect(screen.getByRole('switch', { name: 'Turn on Garge Security' })).toHaveAttribute('aria-checked', 'false')
    })

    it('says the save failed when the refusal has no code', async () => {
        updateSensorSecurity.mockRejectedValue(new Error('Something broke.'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        await waitFor(() => expect(toggle).toBeEnabled())
        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Failed to save Garge Security'))
        expect(screen.getByRole('switch', { name: 'Turn on Garge Security' })).toHaveAttribute('aria-checked', 'false')
    })

    it('is read-only for users who do not own the sensor', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'armed', isOwner: false }))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const card = await findCard()

        expect(within(card).getByText('On')).toBeInTheDocument()
        expect(screen.queryByRole('switch')).not.toBeInTheDocument()
        expect(within(card).queryByRole('spinbutton')).not.toBeInTheDocument()
        expect(screen.queryByRole('link', { name: 'Create charging automation' })).not.toBeInTheDocument()
    })

    // The API is the only judge of what qualifies, so a refusal is what surfaces the CTA.
    it('surfaces the charging CTA when the API refuses for want of a rule', async () => {
        updateSensorSecurity.mockRejectedValue(refusal('Add a charging automation first.', 'charging_automation_required'))
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        const toggle = await screen.findByRole('switch', { name: 'Turn on Garge Security' })
        expect(toggle).toBeEnabled()
        expect(screen.queryByRole('link', { name: 'Create charging automation' })).not.toBeInTheDocument()

        fireEvent.click(toggle)

        await waitFor(() => expect(toastSpies.error).toHaveBeenCalledWith('Create a charging automation for this sensor first'))
        expect(screen.getByRole('link', { name: 'Create charging automation' })).toBeInTheDocument()
    })

    it('re-fetches every 60 seconds while pending, reports the new state and stops on unmount', async () => {
        vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' }))
        const onSecurityChange = vi.fn()
        const { unmount } = render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} onSecurityChange={onSecurityChange} />)

        await pollingStarted()
        expect(getSensorSecurity).toHaveBeenCalledTimes(1)

        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'armed' }))
        await act(async () => { vi.advanceTimersByTime(60_000) })

        await waitFor(() => expect(getSensorSecurity).toHaveBeenCalledTimes(2))
        await waitFor(() => expect(screen.queryByText('Turns on at the sensor\'s next check-in, within about an hour.')).not.toBeInTheDocument(), { timeout: 5000 })
        expect(onSecurityChange).toHaveBeenCalledWith(7, { enabled: true, state: 'armed' })

        await act(async () => { vi.advanceTimersByTime(120_000) })
        expect(getSensorSecurity).toHaveBeenCalledTimes(2)

        unmount()
    })

    it('ignores a poll that was in flight when the user turned it off', async () => {
        vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' }))
        const onSecurityChange = vi.fn()
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} onSecurityChange={onSecurityChange} />)

        await pollingStarted()
        const toggle = screen.getByRole('switch', { name: 'Turn off Garge Security', hidden: true })

        let resolvePoll: (value: SensorSecurity) => void = () => {}
        getSensorSecurity.mockReturnValueOnce(new Promise<SensorSecurity>(resolve => { resolvePoll = resolve }))
        await act(async () => { vi.advanceTimersByTime(60_000) })
        await waitFor(() => expect(getSensorSecurity).toHaveBeenCalledTimes(2))

        fireEvent.click(toggle)
        await waitFor(() => expect(toastSpies.success).toHaveBeenCalledWith('Garge Security turned off'))

        await act(async () => { resolvePoll(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' })) })

        expect(screen.getByRole('switch', { name: 'Turn on Garge Security', hidden: true })).toHaveAttribute('aria-checked', 'false')
        expect(screen.queryByText('Turns on at the sensor\'s next check-in, within about an hour.')).not.toBeInTheDocument()
        expect(onSecurityChange).toHaveBeenCalledTimes(1)
        expect(onSecurityChange).toHaveBeenCalledWith(7, { enabled: false, state: 'off' })
    })

    it('ignores a poll that was in flight when the user saved', async () => {
        vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' }))
        updateSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'armed' }))
        const onSecurityChange = vi.fn()
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} onSecurityChange={onSecurityChange} />)

        const heading = await screen.findByText('Garge Security', { selector: 'h3' })
        const card = heading.closest('.rounded-2xl') as HTMLElement
        await pollingStarted()

        let resolvePoll: (value: SensorSecurity) => void = () => {}
        getSensorSecurity.mockReturnValueOnce(new Promise<SensorSecurity>(resolve => { resolvePoll = resolve }))
        await act(async () => { vi.advanceTimersByTime(60_000) })
        await waitFor(() => expect(getSensorSecurity).toHaveBeenCalledTimes(2))

        fireEvent.click(within(card).getByRole('switch', { name: 'Turn off Garge Security', hidden: true }))
        await waitFor(() => expect(toastSpies.success).toHaveBeenCalledWith('Garge Security turned off'))

        await act(async () => { resolvePoll(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' })) })

        expect(within(card).getByRole('switch', { name: 'Turn on Garge Security', hidden: true })).toHaveAttribute('aria-checked', 'false')
        expect(onSecurityChange).toHaveBeenCalledTimes(1)
        expect(onSecurityChange).toHaveBeenCalledWith(7, { enabled: false, state: 'off' })
    })

    it('stops polling when the drawer closes while pending', async () => {
        vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] })
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'pending', reason: 'awaiting_wake' }))
        const { unmount } = render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)

        await pollingStarted()
        unmount()
        await act(async () => { vi.advanceTimersByTime(180_000) })

        expect(getSensorSecurity).toHaveBeenCalledTimes(1)
    })

    it('renders one of each card after repeated re-renders', async () => {
        getSensorSecurity.mockResolvedValue(makeSecurity({ enabled: true, state: 'armed' }))
        const { rerender } = render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)
        await findCard()

        for (let i = 0; i < 4; i++) {
            await act(async () => {
                rerender(<DeviceDrawer device={{ ...makeVoltage(), latestValue: 12 + i }} onClose={() => {}} onRename={() => {}} />)
            })
        }

        expect(screen.queryAllByRole('heading', { name: 'Garge Security' })).toHaveLength(1)
        expect(screen.queryAllByRole('heading', { name: 'Voltage color thresholds' })).toHaveLength(1)
    })


    it('explains the battery cost in a tooltip', async () => {
        render(<DeviceDrawer device={makeVoltage()} onClose={() => {}} onRename={() => {}} />)
        const card = await findCard()

        const info = within(card).getByRole('button', { name: 'Wakes the sensor every 10 minutes. This feature uses more battery and will charge more often.' })
        fireEvent.click(info)

        expect(await within(card).findByRole('tooltip')).toHaveTextContent('Wakes the sensor every 10 minutes. This feature uses more battery and will charge more often.')
    })

})
