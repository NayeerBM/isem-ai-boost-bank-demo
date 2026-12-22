const ERROR_MESSAGES = [
    "ADD_DEL_MODE is required.",
    "ADD_DEL_MODE expected values are 'ADD', 'DEL' or 'UPDATE'.",
];

const isBad = (file) => file.name.toLowerCase().includes("error");

export function findFileErrors(files) {
    return files.filter(isBad).flatMap((file) =>
        ERROR_MESSAGES.map((message, index) => ({ key: `${file.uid}-${index}`, fileName: file.name, message })));
}

export function dropBadFiles(files) {
    return files.filter((file) => !isBad(file));
}
