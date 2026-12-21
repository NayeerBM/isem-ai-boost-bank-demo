// Saves text as a file in the browser (demo downloads, no server).
export function downloadFile(fileName, text, type = "text/csv") {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    URL.revokeObjectURL(url);
}
