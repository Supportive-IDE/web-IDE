import Prism from "prismjs";
import "prismjs/themes/prism.css";
import "prismjs/components/prism-python";

/**
 * Creates a <code> element (in string form) and highlights its contents.
 * @param {string | string[]} code 
 * @returns {string}
 */
export const codeInline = code => {
    return `<code class="language-python">${Prism.highlight(typeof code === "string" ? 
        code: code.join("\n"), Prism.languages.python, "python")
    }</code>`;
}

/**
 * Creates a <pre> element (in string form) and highlights its contents.
 * @param {string | string[]} code 
 * @returns {string}
 */
export const codeBlock = code => {
    return `<pre>${codeInline(code)}</pre>`
}

/**
 * Creates a <pre> element and highlights its contents.
 * @param {string | string[]} code 
 * @returns {HTMLPreElement}
 */
export const createCodeBlock = code => {
    const pre = document.createElement("pre");
    pre.innerHTML = codeInline(code);
    return pre;
}