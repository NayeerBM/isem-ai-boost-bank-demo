import { useEffect, useState } from "react";

export const ACTION_DELAY = 800;

export default function useLoading(key, ms = 500) {
    const [loadedKey, setLoadedKey] = useState(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoadedKey(key), ms);
        return () => clearTimeout(timer);
    }, [key, ms]);

    return loadedKey !== key;
}
