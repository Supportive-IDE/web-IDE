import { codeBlock, codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { getParamValue, LINE_NUMBER, createP } from "../utils"

export const assignCompares = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const parentText = getParamValue("parentText", "", misconInfo);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    newElem.innerHTML = `
        <h1>Use ${codeInline("==")} to check equality</h1>
        <p>It looks like you are checking if two or more values are equal on line ${lineNumber}.</p>
        ${
            parentText !== "" && codeBlock(parentText)
        }
        <p>The code above will cause a ${codeInline("SyntaxError")} because you are 
        using ${codeInline("=")} instead of ${codeInline("==")}.</p>
        <p>Use ${codeInline("==")} to check if two values are equal.</p>
        ${codeBlock(["day = 'Tuesday'", "", "# Incorrect", "if day = 'Saturday':", "\t# Code omitted", "",
            "", "# Correct", "if day == 'Saturday':", "\t# Code omitted"
        ])}
        <h2>Try it out</h2>
        <p>${codeInline("=")} is only used to assign a value to a variable. This means ${codeInline("=")} should never be used 
        in ${codeInline("if")}, ${codeInline("elif")}, ${codeInline("while")}, or ${codeInline("return")} statements.</p>
        <p>The code below causes a ${codeInline("SyntaxError")}:</p>`
        // <MiniIDE startingCode={['age = 9', '','# Correct syntax', 'if age == 10:', '\tprint("You are 10!")', 'else:', '\tprint("You are not 10")']} />
    newElem.appendChild(miniIDE(['age = 9', '','# Incorrect syntax', 'if age = 10:', '\tprint("You are 10!")', 'else:', '\tprint("You are not 10")']));
    newElem.appendChild(createP(`To fix the error, change ${codeInline("=")} to ${codeInline("==")}`));
    newElem.appendChild(miniIDE(['age = 9', '','# Correct syntax', 'if age == 10:', '\tprint("You are 10!")', 'else:', '\tprint("You are not 10")']));
    return newElem;
}