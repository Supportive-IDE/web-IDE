import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, createUl } from "../utils";

// URL params
const loopTextParam = "loopText";
const exitLineParam = "earlyExitLine";
const exitTextParam = "earlyExitText";

export const whileSameAsIf = misconInfo => {
    const loopText = misconInfo.has(loopTextParam) ? misconInfo.get(loopTextParam) : "";
    const exitLines = misconInfo.getAll(exitLineParam);
    const exitTexts = misconInfo.getAll(exitTextParam);

    const adjustIndents = () => {
        const spaces = loopText.indexOf("while");
        let indent = "";
        for (let i = 0; i < spaces; i++) {
            indent = `${indent} `;
        }
        const lines = loopText.split("\n");
        for (let i = 0; i < lines.length; i++) {
            if (lines[i].indexOf(indent) === 0) {
                lines[i] = lines[i].substring(spaces);
            }
        }
        return lines.join("\n");
    }

    const explainExits = () => {
        const parts = exitTexts.map((t, i) => {
            return `${codeInline(t)} on line ${exitLines[i]}`
        });
        return parts;
    }

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`This ${codeInline("while")} loop doesn&apos;t loop`));
    newElem.appendChild(createP(`The code inside this ${codeInline("while")} loop only runs once:`));
    newElem.appendChild(createCodeBlock(adjustIndents()));
    newElem.appendChild(createP(`If you only want the loop to run once, you can change ${codeInline("while")} to ${codeInline("if")}.`));
    newElem.appendChild(createH2("Why does it matter?"));
    newElem.appendChild(createP(`The purpose of a ${codeInline("while")} loop is to repeat some code as long as a condition is true. If you don&apos;t 
        need to repeat the code, it is clearer and more efficient to use ${codeInline("if")}.`));
    newElem.appendChild(createH2("But I want the loop to run more than once!"));
    newElem.appendChild(createP(`The ${codeInline("while")} loop only runs once because the following lines cause the loop to end:`));
    newElem.appendChild(createUl(explainExits()));
    newElem.appendChild(createP("You will need to remove or move any code that causes the loop to end."));
    newElem.appendChild(createH2("Example - Fixing a broken loop"));
    newElem.appendChild(createP("The loop in this code will always end the first time it runs:"));
    newElem.appendChild(miniIDE(['# Incorrect', '', 'def remove_exclamation(message):', '\twhile message[-1] == "!":', '\t\tmessage = message[:-1]', '\t\treturn message', '', 'result = remove_exclamation("Hello!!!!")', 'print(result) # Should print "Hello"']));
    newElem.appendChild(createP(`The loop ends because of the ${codeInline("return")} inside the loop. Moving the ${codeInline("return")} outside the loop will fix this example:`));
    newElem.appendChild(miniIDE(['# Correct', '', 'def remove_exclamation(message):', '\twhile message[-1] == "!":', '\t\tmessage = message[:-1]', '\treturn message', '', 'result = remove_exclamation("Hello!!!!")', 'print(result) # Should print "Hello"']));

    return newElem;
}