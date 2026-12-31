'use client';

import React, { useEffect, useState } from 'react';
import { toast } from '@sjolystinnovation/app-kit/toast';
import { apiFieldErrors } from '@sjolystinnovation/app-kit/api';
import { isValidGoogleAnalyticsId, isValidPixelId, isValidTikTokPixelId } from '@sjolystinnovation/app-kit/consent';
import MarketingService, { type MarketingConfig } from '@/services/marketingService';
import { inputClass } from '@/components/TextInput';
import type { FieldErrors } from '@/lib/errors';

type Field = keyof MarketingConfig;
type Form = Record<Field, string>;

interface FieldSpec {
    name: Field;
    label: string;
    hint: string;
    invalid: string;
    isValid: (id: string) => boolean;
}

const FIELDS: FieldSpec[] = [
    { name: 'metaPixelId', label: 'Meta Pixel ID', hint: '5 to 20 digits, from Meta Events Manager.', invalid: 'Enter the Meta Pixel ID as 5 to 20 digits.', isValid: isValidPixelId },
    { name: 'tikTokPixelId', label: 'TikTok Pixel ID', hint: '10 to 32 capital letters and digits, from TikTok Events Manager.', invalid: 'Enter the TikTok Pixel ID as 10 to 32 capital letters and digits.', isValid: isValidTikTokPixelId },
    { name: 'googleAnalyticsId', label: 'Google Analytics measurement ID', hint: 'Starts with G-, such as G-ABC123DEF4. Keep Google signals off in the Google Analytics property, since the cookie banner says it is used for statistics only.', invalid: 'Enter a measurement ID that starts with G-, such as G-ABC123DEF4.', isValid: isValidGoogleAnalyticsId },
];

const toForm = (config: MarketingConfig): Form => ({
    metaPixelId: config.metaPixelId ?? '',
    tikTokPixelId: config.tikTokPixelId ?? '',
    googleAnalyticsId: config.googleAnalyticsId ?? '',
});

const sameForm = (a: Form, b: Form) => FIELDS.every(f => a[f.name].trim() === b[f.name].trim());

/** The marketing tool IDs. Visitors get the consent banner once one is set, and each tool loads only after they accept. */
export default function MarketingCard() {
    const [saved, setSaved] = useState<Form | null>(null);
    const [form, setForm] = useState<Form | null>(null);
    const [failed, setFailed] = useState(false);
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState<FieldErrors>({});

    useEffect(() => {
        let active = true;
        MarketingService.getSettings()
            .then(config => {
                if (!active) return;
                setSaved(toForm(config));
                setForm(toForm(config));
            })
            .catch(e => {
                if (!active) return;
                // No form without the stored IDs, since saving a blank one would turn every tool off.
                setFailed(true);
                toast.error(e instanceof Error && e.message ? e.message : 'Failed to load the marketing settings');
            });
        return () => { active = false; };
    }, []);

    if (failed) {
        return <p className="text-xs text-gray-500">Could not load the marketing settings.</p>;
    }
    if (form === null || saved === null) {
        return <div className="h-48 bg-gray-800/40 rounded-xl animate-pulse" />;
    }

    const change = (name: Field, value: string) => {
        setForm({ ...form, [name]: value });
        if (errors[name]) {
            const rest = { ...errors };
            delete rest[name];
            setErrors(rest);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const invalid: FieldErrors = {};
        for (const f of FIELDS) {
            // Trimmed but not uppercased, so a lowercase ID shows the error instead of being changed without a word.
            const id = form[f.name].trim();
            if (id !== '' && !f.isValid(id)) invalid[f.name] = [f.invalid];
        }
        setErrors(invalid);
        if (Object.keys(invalid).length > 0) return;

        const blankToNull = (id: string) => id.trim() === '' ? null : id.trim();
        setSaving(true);
        try {
            const stored = toForm(await MarketingService.updateSettings({
                metaPixelId: blankToNull(form.metaPixelId),
                tikTokPixelId: blankToNull(form.tikTokPixelId),
                googleAnalyticsId: blankToNull(form.googleAnalyticsId),
            }));
            setSaved(stored);
            setForm(stored);
            toast.success('Marketing settings saved');
        } catch (err) {
            const fieldErrors = apiFieldErrors(err);
            if (fieldErrors) {
                setErrors(fieldErrors);
                toast.error('Check the highlighted fields');
            } else {
                toast.error(err instanceof Error && err.message ? err.message : 'Failed to save the marketing settings');
            }
        } finally {
            setSaving(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} noValidate className="space-y-4 bg-gray-900/50 border border-gray-700/40 rounded-xl p-4">
            <p className="text-xs text-gray-500">
                Visitors get a cookie banner once an ID is set, and each tool loads only after they accept. Leave an ID blank to turn that tool off. Update the cookie policy to name the tools you turn on.
            </p>
            <div className="grid gap-4">
                {FIELDS.map(f => {
                    const id = `marketing-${f.name}`;
                    const fieldErrors = errors[f.name];
                    return (
                        <div key={f.name}>
                            <label htmlFor={id} className="block text-xs font-medium text-gray-400 mb-1.5">{f.label}</label>
                            <input
                                id={id}
                                name={f.name}
                                type="text"
                                autoComplete="off"
                                spellCheck={false}
                                value={form[f.name]}
                                onChange={e => change(f.name, e.target.value)}
                                disabled={saving}
                                aria-invalid={fieldErrors ? true : undefined}
                                className={`${inputClass}${fieldErrors ? ' border-red-500/60' : ''}`}
                            />
                            {!fieldErrors && <p className="text-xs text-gray-500 mt-1">{f.hint}</p>}
                            {fieldErrors?.map((msg, i) => <p key={i} className="text-xs text-red-400 mt-1">{msg}</p>)}
                        </div>
                    );
                })}
            </div>
            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={saving || sameForm(form, saved)}
                    className="px-3 py-1.5 text-sm font-medium text-gray-100 bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {saving ? 'Saving...' : 'Save'}
                </button>
            </div>
        </form>
    );
}
