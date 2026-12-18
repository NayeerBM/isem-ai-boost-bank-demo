// Hash URLs look like "#/path?key=value". These helpers split and build them.

export function parseHash(hash = window.location.hash) {
    const [path, query = ""] = hash.split("?");
    return { path, params: new URLSearchParams(query) };
}

export function buildHash(path, params = {}) {
    const query = new URLSearchParams(params).toString();
    return query ? `${path}?${query}` : path;
}
