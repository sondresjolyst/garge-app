import { useEffect, useRef } from 'react';

const KEY = 'gargeOverlay';

interface Entry {
    id: number;
    onBack: () => void;
}

// Open overlays, oldest first.
const open: Entry[] = [];
// Our history entries, oldest first. The last one is the current entry while an overlay is open.
let pushed: number[] = [];
// The entry our own step back lands on. undefined means no step is running, null means a page entry,
// and 'any' means a step over an entry left behind by a closed overlay.
let stepTarget: number | null | 'any' | undefined;
// Overlays opened while our own step runs. They push after it, or the step would remove their entry.
let waiting: Entry[] = [];
// Overlays opened without a user gesture, for example on page load. Safari skips entries pushed
// without a gesture when the user goes back, so they push on the next tap or key press.
let deferred: Entry[] = [];
let flushQueued = false;
// A link click in this task. Its navigation must not be undone by a step back.
let linkClicked = false;
// Starts from the time, so ids stay unique across reloads that keep old entries.
let nextId = Date.now();
let listening = false;

function currentId(): number | null {
    const state: unknown = window.history.state;
    if (typeof state !== 'object' || state === null) return null;
    const id = (state as Record<string, unknown>)[KEY];
    return typeof id === 'number' ? id : null;
}

function hasGesture(): boolean {
    const activation = (navigator as { userActivation?: UserActivation }).userActivation;
    return activation === undefined || activation.isActive;
}

function pushEntry(entry: Entry) {
    if (stepTarget !== undefined) {
        waiting.push(entry);
        return;
    }
    if (!hasGesture()) {
        deferred.push(entry);
        return;
    }
    // Our entries below the current one are no longer right under it once a link has moved on.
    const current = currentId();
    pushed = pushed.slice(0, current === null ? 0 : pushed.indexOf(current) + 1);
    window.history.pushState({ [KEY]: entry.id }, '');
    pushed.push(entry.id);
}

// Steps back once over every entry of ours above the newest open overlay.
function flush() {
    flushQueued = false;
    if (stepTarget !== undefined || linkClicked) return;
    const current = currentId();
    // A link has moved on, so the entries are no longer on top.
    if (current === null || current !== pushed[pushed.length - 1]) return;
    const openIds = new Set(open.map(entry => entry.id));
    let count = 0;
    while (count < pushed.length && !openIds.has(pushed[pushed.length - 1 - count])) count++;
    if (count === 0) return;
    pushed = pushed.slice(0, pushed.length - count);
    stepTarget = pushed[pushed.length - 1] ?? null;
    window.history.go(-count);
}

function queueFlush() {
    if (flushQueued) return;
    flushQueued = true;
    queueMicrotask(flush);
}

// Pushes the entries of overlays that opened without a gesture, inside this gesture.
function pushDeferred() {
    const ready = deferred.filter(entry => open.includes(entry));
    deferred = [];
    ready.forEach(pushEntry);
}

function onClick(event: MouseEvent) {
    const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
    if (!(link instanceof HTMLAnchorElement) || link.target === '_blank' || link.origin !== window.location.origin) {
        pushDeferred();
        return;
    }
    linkClicked = true;
    setTimeout(() => { linkClicked = false; }, 0);
}

function onKeyDown(event: KeyboardEvent) {
    if (event.key !== 'Escape') pushDeferred();
}

function onPopState() {
    const current = currentId();
    const index = current === null ? -1 : pushed.indexOf(current);
    pushed = pushed.slice(0, index + 1);

    const ownStep = stepTarget === 'any' || (stepTarget !== undefined && stepTarget === current);
    stepTarget = undefined;
    if (!ownStep) {
        // The user went back. Close every overlay whose entry is gone, newest first.
        for (const entry of [...open].reverse()) {
            if (!pushed.includes(entry.id)) entry.onBack();
        }
    }

    // An entry left behind by a closed overlay, for example after a link. Step over it.
    const landed = currentId();
    if (landed !== null && !open.some(entry => entry.id === landed)) {
        stepTarget = 'any';
        window.history.go(-1);
        return;
    }

    const ready = waiting.filter(entry => open.includes(entry));
    waiting = [];
    ready.forEach(pushEntry);
    queueFlush();
}

/**
 * While `open`, adds a history entry so the phone back gesture calls `onClose` instead of
 * leaving the page. Closing another way removes the entry again. When `closable` is false,
 * back keeps the overlay open. `onClose` must close the overlay.
 */
export function useBackToClose(isOpen: boolean, onClose: () => void, closable = true) {
    const onCloseRef = useRef(onClose);
    const closableRef = useRef(closable);
    useEffect(() => {
        onCloseRef.current = onClose;
        closableRef.current = closable;
    });

    useEffect(() => {
        if (!isOpen) return;
        if (!listening) {
            window.addEventListener('popstate', onPopState);
            document.addEventListener('click', onClick, true);
            document.addEventListener('keydown', onKeyDown, true);
            listening = true;
        }

        const entry: Entry = {
            id: nextId++,
            onBack: () => {
                if (!closableRef.current) {
                    pushEntry(entry);
                    return;
                }
                open.splice(open.indexOf(entry), 1);
                onCloseRef.current();
            },
        };
        open.push(entry);
        pushEntry(entry);

        return () => {
            const index = open.indexOf(entry);
            if (index === -1) return;
            open.splice(index, 1);
            queueFlush();
        };
    }, [isOpen]);
}
