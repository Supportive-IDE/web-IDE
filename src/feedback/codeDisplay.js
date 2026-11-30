import Prism from "prismjs";
import "prismjs/themes/prism.css";
import "prismjs/components/prism-python";

export const codeInline = code => {
    return `<code class="language-python">${Prism.highlight(typeof code === "string" ? 
        code: code.join("\n"), Prism.languages.python, "python")
    }</code>`;
}

export const codeBlock = code => {
    return `<pre>${codeInline(code)}</pre>`
}