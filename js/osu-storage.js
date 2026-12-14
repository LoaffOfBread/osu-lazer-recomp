let opening;
let session;
let closing;

export function openStorage(root) {
    if (closing)
        return closing.then(() => openStorage(root));

    opening ??= open(root);
    return opening;
}

async function open(root) {
    if (!globalThis.indexedDB)
        return "Session storage (IndexedDB unavailable)";

    // IDBFS reconciles the entire mount. Two independent writers could otherwise
    // delete files written by the other tab between syncs.
    if (!navigator.locks)
        return "Session storage (exclusive storage access unavailable)";

    const release = await acquireLock(root);
    if (!release)
        return "Session storage (another tab owns the library)";

    let FS;
    let mounted = false;
    const sync = populate => new Promise((resolve, reject) =>
        FS.syncfs(populate, error => error ? reject(error) : resolve()));

    try {
        const module = getDotnetRuntime(0).Module;
        FS = module.FS;
        const IDBFS = module.IDBFS;
        FS.mkdirTree(root);
        FS.mount(IDBFS, {}, root);
        mounted = true;
        await sync(true);
    } catch (error) {
        if (mounted)
            FS.unmount(root);

        release();
        console.warn("osu!lazer could not open its IndexedDB library", error);
        return "Session storage (IndexedDB could not be opened)";
    }

    const events = new AbortController();
    const current = {
        FS,
        root,
        sync,
        release,
        events,
        lastFlush: Promise.resolve(),
        flushing: false,
        closing: false,
    };
    session = current;

    // The SDK's bundled IDBFS requires explicit syncs. Flush on a timer
    // and when the page goes into the background.
    function syncInBackground() {
        if (!current.flushing && !current.closing)
            flushStorage().catch(error => console.warn("osu!lazer could not save its IndexedDB library", error));
    }

    current.timer = setInterval(syncInBackground, 5000);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden)
            syncInBackground();
    }, { signal: events.signal });

    globalThis.addEventListener?.("pagehide", syncInBackground, { signal: events.signal });

    return "IndexedDB";
}

function acquireLock(root) {
    return new Promise((resolve, reject) => {
        navigator.locks.request(`osu-lazer:${root}`, { ifAvailable: true }, lock => {
            if (!lock) {
                resolve(null);
                return;
            }

            return new Promise(release => resolve(release));
        }).catch(reject);
    });
}

export function flushStorage() {
    if (!session)
        return Promise.resolve(false);

    const current = session;
    const flush = current.lastFlush.then(async () => {
        current.flushing = true;
        try {
            await current.sync(false);
            return true;
        } finally {
            current.flushing = false;
        }
    });

    // A failed sync must not prevent a subsequent retry.
    current.lastFlush = flush.catch(() => {});
    return flush;
}

export function closeStorage() {
    closing ??= close().finally(() => { closing = null; });
    return closing;
}

async function close() {
    await opening;
    const current = session;
    if (current) {
        current.closing = true;
        try {
            await flushStorage();
        } catch (error) {
            // Keep the mount and exclusive lock so that background sync can retry.
            current.closing = false;
            throw error;
        }

        clearInterval(current.timer);
        current.events.abort();
        try {
            current.FS.unmount(current.root);
        } finally {
            session = null;
            opening = null;
            current.release();
        }
    } else
        opening = null;
}
