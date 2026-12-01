import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { getParamValue, LINE_NUMBER, createP, createH1, createH2 } from "../utils"

export const assignCompares = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const parentText = getParamValue("parentText", "", misconInfo);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    newElem.appendChild(createH1(`Use ${codeInline("==")} to check equality`));
    newElem.appendChild(createP(`It looks like you are checking if two or more values are equal on line ${lineNumber}.`));
    if (parentText !== "") newElem.appendChild(createCodeBlock(parentText));
    newElem.appendChild(createP(`The code above will cause a ${codeInline("SyntaxError")} because you are 
        using ${codeInline("=")} instead of ${codeInline("==")}.`));
    newElem.appendChild(createP(`Use ${codeInline("==")} to check if two values are equal.`));
    newElem.appendChild(createCodeBlock(["day = 'Tuesday'", "", "# Incorrect", "if day = 'Saturday':", "\t# Code omitted", "",
            "", "# Correct", "if day == 'Saturday':", "\t# Code omitted"
        ]));
    newElem.appendChild(createH2(`Try it out`));
    newElem.appendChild(createP(`${codeInline("=")} is only used to assign a value to a variable. This means ${codeInline("=")} should never be used 
        in ${codeInline("if")}, ${codeInline("elif")}, ${codeInline("while")}, or ${codeInline("return")} statements.`));
    newElem.appendChild(createP(`The code below causes a ${codeInline("SyntaxError")}:`));
    newElem.appendChild(miniIDE(['age = 9', '','# Incorrect syntax', 'if age = 10:', '\tprint("You are 10!")', 'else:', '\tprint("You are not 10")']));
    newElem.appendChild(createP(`To fix the error, change ${codeInline("=")} to ${codeInline("==")}`));
    newElem.appendChild(miniIDE(['age = 9', '','# Correct syntax', 'if age == 10:', '\tprint("You are 10!")', 'else:', '\tprint("You are not 10")']));
    return newElem;
}