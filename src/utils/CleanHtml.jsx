// src/utils/cleanHtml.js
export default function CleanHtml(html = "") {
    return html
        .replace(/&nbsp;/g, " ")
        .replace(/\u00A0/g, " ");
}