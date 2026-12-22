import { useEffect, useRef } from 'react';

const KEY = 'gargeOverlay';

interface Entry {
    id: number;
    back: () => void;
}

// Open overlays, newest last. Back closes only the newest.
const stack: Entry[] = [];
let nextId = 1;
let ownPops = 0;
// Entries added while our own step back is still running. They wait for it, or the step back would remove them.
let waiting: Entry[] = [];
let listening = false;

function pushEntry(entry: Entry) {
    if (ownPops > 0) waiting.push(entry);
    else window.history.pushState({ [KEY]: entry.id }, '');
}

function onPopState() {
    if (ownPops > 0) {
        ownPops--;
        if (ownPops === 0) {
            const ready = waiting.filter(entry => stack.includes(entry));
            waiting = [];
            ready.forEach(pushEntry);
        }
        return;
    }
    stack[stack.length - 1]?.back();
}

function ourEntry(id: number) {
    const state: unknown = window.history.state;
    return typeof state === 'object' && state !== null && (state as Record<string, unknown>)[KEY] === id;
}

/**
 * While `open`, adds a history entry so the phone back gesture calls `onClose` instead of
 * leaving the page. Closing another way removes the entry again. When `closable` is false,
 * back keeps the overlay open.
 */
export function useBackToClose(open: boolean, onClose: () => void, closable = true) {
    const onCloseRef = useRef(onClose);
    const closableRef = useRef(closable);
    useEffect(() => {
        onCloseRef.current = onClose;
        closableRef.current = closable;
    });

    useEffect(() => {
        if (!open) return;
        if (!listening) {
            window.addEventListener('popstate', onPopState);
            listening = true;
        }

        const id = nextId++;
        const entry: Entry = {
            id,
            back: () => {
                if (!closableRef.current) {
                    pushEntry(entry);
                    return;
                }
                stack.splice(stack.indexOf(entry), 1);
                onCloseRef.current();
            },
        };
        stack.push(entry);
        pushEntry(entry);

        return () => {
            const index = stack.indexOf(entry);
            if (index === -1) return;
            stack.splice(index, 1);
            // A link inside the overlay has already moved on, so only step back over our own entry.
            if (ourEntry(id)) {
                ownPops++;
                window.history.back();
            }
        };
    }, [open]);
}
