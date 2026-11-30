import { codeBlock, codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createP, getParamValue, LINE_NUMBER } from "../utils";

export const colonAssigns = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const fullText = getParamValue("text", "", misconInfo);
    let variableName = getParamValue("variableName", "", misconInfo);
    variableName = variableName !== "" ? `${codeInline(variableName)}` : "a variable";
    let assignedValue = getParamValue("assignedValue", "", misconInfo);
    assignedValue = assignedValue !== "" ? `${codeInline(assignedValue)}` : "a value";

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    newElem.innerHTML = `
        <h1>Use ${codeInline("=")} to assign a value to a variable</h1>
        <p>It looks like you are trying to assign ${assignedValue} to ${variableName} on line ${lineNumber}.</p>
        ${fullText !== "" && fullText !== "undefined" && codeBlock(fullText)}
        <p>The code above will cause a ${codeInline("SyntaxError")}. To fix this, replace ${codeInline(":")} with ${codeInline("=")}.</p>
        ${codeBlock(['# Incorrect', "day: 'Tuesday'", "", "# Correct", "day = 'Tuesday'"])}
        <h2>Try it out</h2>
        <p>The code below will not assign 0.99 to ${codeInline("price")}.</p>
    `
    newElem.appendChild(miniIDE(['# Incorrect syntax', 'price: 0.99', 'print(price)']));
    newElem.appendChild(createP(`To fix the error, change ${codeInline(":")} to ${codeInline("=")}:`));
    newElem.appendChild(miniIDE(['# Correct syntax', 'price = 0.99', 'print(price)']));
    return newElem;
}