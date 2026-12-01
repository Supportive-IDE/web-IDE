import { codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER } from "../utils";

export const deferredReturn = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    newElem.appendChild(createH1("Unreachable code"));
    newElem.appendChild(createP(`The code beginning on line ${lineNumber} will not run because it follows 
            a ${codeInline("return")} statement. The Python interpreter will always exit a function 
            at a ${codeInline("return")}, skipping any code that follows 
            the ${codeInline("return")} in the function. If the code following ${codeInline("return")}is 
            needed, move it before the ${codeInline("return")}. Otherwise, delete it or comment 
            it out.`));
    newElem.appendChild(createP("This issue is sometimes caused by an indentation mistake so check that the unreachable code is in the right place."));
    newElem.appendChild(createH2("An example"));
    newElem.appendChild(createP("Run the code below and notice how the second print statement never executes:"));
    newElem.appendChild(miniIDE(['# Incorrect', ' ','def test():', '\tprint("First print")', '\treturn 1', '\tprint("Second print")', '', 'my_var = test()']));
    newElem.appendChild(createP(`The second print statement will never be reached because Python will exit ${codeInline("test()")} as soon as 
        it reaches ${codeInline("return")}.`));
    newElem.appendChild(createP(`Move the second print statement before the ${codeInline("return")} to fix the issue:`))
    newElem.appendChild(miniIDE(['# Correct', ' ', 'def test():', '\tprint("First print")', '\tprint("Second print")', '\treturn 1', '', 'my_var = test()']));
    return newElem;

}