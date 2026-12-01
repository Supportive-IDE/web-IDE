import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue, createUl } from "../utils";

export const iterationRequiresTwoLoops = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const outerLoopText = getParamValue("outerLoopText", "", misconInfo);
    const loopVariable = getParamValue("outerLoopVariable", "", misconInfo);
    const modifiedLoopTypes = misconInfo.getAll("modifiedInType");
    const modifiedInStartLines = misconInfo.getAll("modifiedInStartLine");

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    
    newElem.appendChild(createH1(`A ${codeInline("while")} loop might not be needed`));
    newElem.appendChild(createP(`The ${codeInline("while")} loop on line ${lineNumber} has a &quot;loop variable&quot;, ${loopVariable}.`));
    newElem.appendChild(createCodeBlock(outerLoopText));
    if (modifiedLoopTypes.length === 1) {
        newElem.appendChild(createP(`The value of a ${codeInline("while")} loop variable should be changed each time the 
                loop runs. In your code, ${loopVariable} is only changed inside a nested ${codeInline(modifiedLoopTypes[0])} loop 
                that starts on line ${modifiedInStartLines[0]}. This means the ${codeInline("while")} loop might 
                not be needed.`))
    } else if (modifiedLoopTypes.length > 1) {
        newElem.appendChild(createP(`The value of a ${codeInline("while")} loop variable should be changed each time the 
                loop runs. In your code, ${loopVariable} is only changed inside nested loops: ${codeInline(modifiedLoopTypes[0])} loop 
                that starts on line ${modifiedInStartLines[0]}.`));
        newElem.appendChild(createUl(modifiedLoopTypes.map((loopType, i) => `A ${codeInline(loopType)} loop starting on line ${modifiedInStartLines[i]}`)));
        newElem.appendChild(createP(`This means the ${codeInline("while")} loop might 
                        not be needed.`));
    } else {
        newElem.appendChild(createP(`The value of a ${codeInline("while")} loop variable should be changed each time the 
                loop runs. In your code, ${loopVariable} is only changed inside nested loops. This means the ${codeInline("while")} loop might 
                not be needed.`))
    }
    newElem.appendChild(createH2("Example"));
    newElem.appendChild(createP(`The ${codeInline("while")} loop in this example doesn&apos;t do anything:`));
    newElem.appendChild(miniIDE(['i = 0', 'message = "hello"', '', '# Unnecessary while loop', 'while i < len(message):', '\tfor letter in message:', '\t\tprint(letter)', '\t\ti += 1']));
    newElem.appendChild(createP(`Here is an improved version without the extra ${codeInline("while")} loop:`));
    newElem.appendChild(miniIDE(['message = "hello"', '', 'for letter in message:', '\tprint(letter)']));
    newElem.appendChild(createP("If you run both examples, you will see the output is the same."));
    return newElem;
}