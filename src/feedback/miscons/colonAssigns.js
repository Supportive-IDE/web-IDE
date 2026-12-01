import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createP, createH2, getParamValue, LINE_NUMBER } from "../utils";

export const colonAssigns = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const fullText = getParamValue("text", "", misconInfo);
    let variableName = getParamValue("variableName", "", misconInfo);
    variableName = variableName !== "" ? `${codeInline(variableName)}` : "a variable";
    let assignedValue = getParamValue("assignedValue", "", misconInfo);
    assignedValue = assignedValue !== "" ? `${codeInline(assignedValue)}` : "a value";

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    newElem.appendChild(createH1(`Use ${codeInline("=")} to assign a value to a variable`));
    newElem.appendChild(createP(`It looks like you are trying to assign ${assignedValue} to ${variableName} on line ${lineNumber}.`));
    if (fullText !== "" && fullText !== "undefined") createCodeBlock(fullText);
    newElem.appendChild(createP(`This will cause a ${codeInline("SyntaxError")}. To fix this, replace ${codeInline(":")} with ${codeInline("=")}.`));
    newElem.appendChild(createCodeBlock(['# Incorrect', "day: 'Tuesday'", "", "# Correct", "day = 'Tuesday'"]));
    newElem.appendChild(createH2(`Try it out`));
    newElem.appendChild(createP(`The code below will not assign 0.99 to ${codeInline("price")}.`));

    newElem.appendChild(miniIDE(['# Incorrect syntax', 'price: 0.99', 'print(price)']));
    newElem.appendChild(createP(`To fix the error, change ${codeInline(":")} to ${codeInline("=")}:`));
    newElem.appendChild(miniIDE(['# Correct syntax', 'price = 0.99', 'print(price)']));
    return newElem;
}