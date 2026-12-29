export function plainText(html) {
    return html.replace(/<(.|\n)*?>/g, "").replace(/&nbsp;/g, " ").trim();
}
