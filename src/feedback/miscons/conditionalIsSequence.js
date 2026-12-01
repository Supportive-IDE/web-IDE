import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createP, createH1, createH2, LINE_NUMBER, getParamValue } from "../utils"

const countSpaces = str => {
    let numSpaces = 0;
    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) === " ") {
            numSpaces++;
        } else {
            return numSpaces;
        }
    }
    return numSpaces;
}

const trimSpaces = text => {
    const lines = text.split("\n");
    const minSpaces = Math.min(...lines.slice(1).map(l => countSpaces(l)));
    const trimmed = lines.slice(1).map(l => l.substring(minSpaces));
    trimmed.unshift(lines[0]);
    return trimmed;
}

const getIfs = (lines, firstLine, ifLines) => {
    const filler = "    # code omitted"
    const ifs = [/*lines[0], filler*/];
    for (const ifNum of ifLines) {
        const i = Number(ifNum) - firstLine;
        ifs.push(lines[i], filler);
    }
    return ifs;
}

export const conditionalIsSequence = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const fullText = getParamValue("fullText", "", misconInfo);
    const fullTextFormatted = trimSpaces(fullText);
    const ifStatementLineNumbers = misconInfo.getAll("statementLine"); // will be strings
    const ifs = getIfs(fullTextFormatted, lineNumber, ifStatementLineNumbers);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`Sequence of ${codeInline("if")} statements`));
    newElem.appendChild(createP(`There is a sequence of similar   statements starting on line ${lineNumber}:`))
    newElem.appendChild(createCodeBlock(ifs));
    newElem.appendChild(createP(`If only one of these statements should run, use ${codeInline("elif")} instead of ${codeInline("if")} for the 
       statements after the first ${codeInline("if")}.`));
    newElem.appendChild(createH2("Why does it matter?"));
    newElem.appendChild(createP(`The first line of an ${codeInline("if")} is always executed. When only one branch in a sequence should run, use ${codeInline("elif")} instead 
        of ${codeInline("if")} for all branches after the first ${codeInline("if")}. This is more efficient because Python will skip the rest of the 
        branches once a match is found. It will also ensure that only one branch of code can execute 
        if the conditions overlap.`));
    newElem.appendChild(createP(`If it should be 
        possible for more than one branch to run, leave the ${codeInline("if")} statements as they are.`));
    newElem.appendChild(createP(`In the following code, both ${codeInline("if")} statements will execute because both 
        conditions are ${codeInline("True")}.`));
    newElem.appendChild(miniIDE(["test = 4", "if test < 5:", '\tprint("smaller than 5")', 'if test < 10:', '\tprint("smaller than 10")']));
    newElem.appendChild(createP(`In this revised version, only one branch will execute because the second ${codeInline("if")} has 
        been replaced with ${codeInline("elif")}. Try running this code with different values of ${codeInline("test")} e.g. 4, 7, 10.`));
    newElem.appendChild(miniIDE(["test = 4", "if test < 5:", '\tprint("smaller than 5")', 'elif test < 10:', '\tprint("smaller than 10")']));
    return newElem;

}