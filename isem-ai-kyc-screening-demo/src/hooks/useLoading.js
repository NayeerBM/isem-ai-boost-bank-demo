import { useEffect, useState } from "react";

// How long a button shows its spinner before the action goes on (devtest
// waits for the server; the dummy data here answers at once).
export const ACTION_DELAY = 800;

// True for a moment each time "key" changes, so tables can show antd's Spin
// while "loading", as devtest does.
export default function useLoading(key, ms = 500) {
    const [loadedKey, setLoadedKey] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoadedKey(key), ms);
        return () => clearTimeout(timer);
    }, [key, ms]);

    return loadedKey !== key;
}
