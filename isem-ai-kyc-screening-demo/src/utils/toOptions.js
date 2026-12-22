export function toOptions(list) {
    return list.map((value) => ({ value, label: value }));
}
