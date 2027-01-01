"use client"

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLayoutEffect, useRef, useState } from 'react';
import {
    HomeIcon,
    BoltIcon,
    WrenchScrewdriverIcon,
    UserCircleIcon,
    ShoppingBagIcon,
} from '@heroicons/react/24/outline';
import { useHasOpenModal } from '@/lib/useHasOpenModal';

const navItems = [
    { href: '/',            label: 'Devices',     Icon: HomeIcon },
    { href: '/electricity', label: 'Electricity', Icon: BoltIcon },
    { href: '/automations', label: 'Auto',        Icon: WrenchScrewdriverIcon },
    { href: '/shop',        label: 'Shop',        Icon: ShoppingBagIcon },
    { href: '/profile',     label: 'Profile',     Icon: UserCircleIcon },
];

// Only the labels follow the text size. Page zoom on phones narrows the screen to as little as 160 px, so in the icon row the items share the bar, and the gutter and padding shrink below 240 px.
const BAR = 'flex items-center gap-[4px] bg-gray-900/90 backdrop-blur-xl border border-gray-700/50 rounded-full p-[8px] max-[240px]:p-[4px] shadow-[0_8px_32px_rgba(0,0,0,0.6)]';

function itemClass(iconsOnly: boolean, isActive: boolean) {
    return `flex flex-col items-center justify-center min-h-[44px] py-[8px] rounded-full transition-all duration-200 cursor-pointer select-none ${
        iconsOnly ? 'w-[44px] min-w-0' : 'min-w-[44px] px-[8px] sm:px-[16px]'
    } ${
        isActive
            ? 'bg-sky-600/20 text-sky-400'
            : 'text-gray-500 hover:text-gray-200 hover:bg-gray-800/60'
    }`;
}

function ItemContent({ label, Icon, iconsOnly, isActive }: { label: string; Icon: typeof HomeIcon; iconsOnly: boolean; isActive: boolean }) {
    return (
        <>
            <Icon className={`size-[20px] shrink-0 transition-all duration-200 ${isActive ? 'stroke-2' : 'stroke-[1.5]'}`} />
            <span className={`text-[0.6875rem] mt-0.5 font-medium whitespace-nowrap ${isActive ? 'text-sky-400' : 'text-gray-500'} ${iconsOnly ? 'sr-only' : ''}`}>
                {label}
            </span>
        </>
    );
}

export default function FloatingNav() {
    const pathname = usePathname();
    const hasOpenModal = useHasOpenModal();
    const frameRef = useRef<HTMLDivElement>(null);
    const labelledRef = useRef<HTMLDivElement>(null);
    const [iconsOnly, setIconsOnly] = useState<boolean | null>(null);

    // Labels drop together once the labelled bar is wider than the screen, as a tab bar does at large text sizes.
    // A hidden labelled copy gives the width, since label widths depend on the device font.
    useLayoutEffect(() => {
        const frame = frameRef.current;
        const labelled = labelledRef.current;
        if (!frame || !labelled) return;
        const measure = () => setIconsOnly(labelled.getBoundingClientRect().width > frame.getBoundingClientRect().width);
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(frame);
        observer.observe(labelled);
        return () => observer.disconnect();
    }, [hasOpenModal]);

    if (hasOpenModal) return null;

    const isActive = (href: string) => href === '/' ? pathname === '/' : !!pathname?.startsWith(href);

    return (
        // Stays hidden until measured, so a slow page never shows the labels crowded together.
        <div ref={frameRef} className={`fixed bottom-5 inset-x-[12px] max-[240px]:inset-x-[4px] z-50 flex justify-center pointer-events-none ${iconsOnly === null ? 'invisible' : 'nav-slide-up'}`}>
            <nav className={`${BAR} max-w-full pointer-events-auto`}>
                {navItems.map(({ href, label, Icon }) => (
                    <Link key={href} href={href} aria-current={isActive(href) ? 'page' : undefined} className={itemClass(iconsOnly === true, isActive(href))}>
                        <ItemContent label={label} Icon={Icon} iconsOnly={iconsOnly === true} isActive={isActive(href)} />
                    </Link>
                ))}
            </nav>
            <div aria-hidden inert className="absolute inset-0 overflow-hidden invisible">
                <div ref={labelledRef} className={`${BAR} w-max`}>
                    {navItems.map(({ href, label, Icon }) => (
                        <span key={href} className={itemClass(false, false)}>
                            <ItemContent label={label} Icon={Icon} iconsOnly={false} isActive={false} />
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
