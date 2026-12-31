import React from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';
import { formatOrgNumber } from '@sjolystinnovation/app-kit/api';
import { ConsentSettingsLink } from '@sjolystinnovation/app-kit/consent';
import { getCompany } from '@/lib/company';

const LINK_CLASS = 'text-xs text-gray-500 hover:text-gray-300 transition-colors';

export default async function Footer({ consentSettings }: { consentSettings: boolean }) {
    const company = await getCompany();
    const year = new Date().getFullYear();
    // The notices above the floating nav add their height, so the last links can scroll clear of them.
    return (
        <footer className="border-t border-gray-800/60 bg-gray-900/80 backdrop-blur-xl pb-[calc(8rem+var(--bottom-notices-height,0px))]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6 flex flex-col items-center text-center">

                {/* Brand */}
                <div className="flex items-center gap-2.5">
                    <BrandLogo width={32} height={37} quality={75} className="h-auto w-8" />
                    <span className="text-sm font-semibold text-gray-300">Garge</span>
                </div>

                {/* Links */}
                <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2">
                    {[
                        // /help only redirects, so a prefetch on every page would cost a request and give nothing.
                        { href: '/help', label: 'Help', prefetch: false },
                        { href: '/contact', label: 'Contact' },
                        { href: '/terms', label: 'Terms of Service' },
                        { href: '/privacy', label: 'Privacy Policy' },
                        { href: '/cookies', label: 'Cookie Policy' },
                    ].map(({ href, label, prefetch }) => (
                        <Link key={href} href={href} prefetch={prefetch} className={LINK_CLASS}>
                            {label}
                        </Link>
                    ))}
                    {consentSettings && <ConsentSettingsLink className={LINK_CLASS} />}
                </nav>

                {/* Bottom */}
                <p className="text-xs text-gray-600">
                    © {year}{' '}
                    <a
                        href="https://www.sjolystinnovation.no/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-gray-400 hover:underline"
                    >
                        {company.legalName}
                    </a>
                    {' '}· Org. nr. {formatOrgNumber(company)}
                </p>

            </div>
        </footer>
    );
}