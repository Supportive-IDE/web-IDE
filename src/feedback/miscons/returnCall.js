import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createH3, createP, LINE_NUMBER, getParamValue } from "../utils";

export const returnCall = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const returnStatement = getParamValue("text", "", misconInfo);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`${codeInline("return")} does not need ${codeInline("()")}`));
    newElem.appendChild(createP(`The value returned on line ${lineNumber} is inside brackets, ${codeInline("()")}:`));
    newElem.appendChild(createCodeBlock(returnStatement));
    newElem.appendChild(createP("These brackets are not necessary so they could be removed. For example, instead of:"));
    newElem.appendChild(createCodeBlock(["def my_func():", "\t# Unnecessary brackets", "\treturn ('Hello, World!')"]));
    newElem.appendChild(createP("...return the value directly:"));
    newElem.appendChild(createCodeBlock(["def my_func():", "\treturn 'Hello, World!'"]));

    newElem.appendChild(createH2("Why does it matter?"));
    newElem.appendChild(createP("Extra brackets do not affect how your code runs. But, they can make the code harder to read. Avoid adding code that is not needed."));
    newElem.appendChild(createP(`The ${codeInline("add_two()")} function below has unnecessary brackets around the return value:`));
    newElem.appendChild(miniIDE(['# Unnecessary brackets', ' ','def add_two(a, b):', '\treturn(a + b)', '', 'result = add_two(1.3, 2.4)', 'print(result)']));
    newElem.appendChild(createP("Try running the revised code below. The unnecessary brackets have been removed. You will see that this version has the same output as before."));
    newElem.appendChild(miniIDE(['# Better', ' ', 'def add_two(a, b):', '\treturn a + b', '', 'result = add_two(1.3, 2.4)', 'print(result)']));
    newElem.appendChild(createH3("What if there are multiple return values?"));
    newElem.appendChild(createP(`Brackets are still not needed when returning more than one value from a function. Python will automatically put the values into 
            a <strong>tuple</strong>—a collection of values inside brackets.`));
    newElem.appendChild(createP(`In the code below, ${codeInline("v1()")} and ${codeInline("v2()")} are almost the same. ${codeInline("v1()")} puts the return 
        values in brackets but ${codeInline("v2()")} does not. Run the code to see that both functions have the same output.`));
    newElem.appendChild(miniIDE(['# Unnecessary brackets', 'def v1():', '\treturn (1, 2, 3)', '', '# Better', 'def v2():', '\treturn 1, 2, 3', '', 'result1 = v1()', 'result2 = v2()', 'print("v1:", result1)', 'print("v2:", result2)']));

    return newElem;
}