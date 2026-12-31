'use client';

import { useEffect, useRef } from 'react';

/**
 * Stacks the notices that sit above the floating nav, such as the consent banner and the install
 * prompt. Publishes their height as --bottom-notices-height, so floating buttons can sit above them.
 */
export default function BottomNotices({ children }: { children: React.ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element || typeof ResizeObserver === 'undefined') return;
        const root = document.documentElement;
        const observer = new ResizeObserver(() => {
            const height = element.offsetHeight;
            root.style.setProperty('--bottom-notices-height', height > 0 ? `${height + 12}px` : '0px');
        });
        observer.observe(element);
        return () => {
            observer.disconnect();
            root.style.removeProperty('--bottom-notices-height');
        };
    }, []);

    return (
        <div ref={ref} data-app-shell className="fixed bottom-24 left-0 right-0 z-40 flex flex-col items-center gap-3 px-4 pointer-events-none">
            {children}
        </div>
    );
}
