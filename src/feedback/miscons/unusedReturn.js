import { codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue, findAndConvertUrlParam } from "../utils";


/** URL params */
const expressionUnusedType = "expressionUnusedType";
const expressionUnusedText = "expressionUnusedText";
const expressionReturnType = "returnType";


// What is the category of the expression with no value? Both types
const expressionType = {
    variable: "userDefinedVariable",
    userDefinedFunction: "userDefinedFunction",
    builtInFunction: "builtInFunction"
}

export const unusedReturn = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)): -1;
    const unusedType = findAndConvertUrlParam(misconInfo, expressionUnusedType);
    const unusedText = findAndConvertUrlParam(misconInfo, expressionUnusedText);
    const returnType = getParamValue(expressionReturnType, "value", misconInfo);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`The {returnType} returned by ${codeInline(unusedText + "()")} is not used`));
    // Summary
    if (unusedType === expressionType.builtInFunction) {
        newElem.appendChild(createP(`${codeInline(unusedText + "()")} is a Python function that returns a ${returnType}. When ${codeInline(unusedText + "()")} is 
            called on line ${lineNumber}, it&apos;s return value is not saved or used, so it will be lost.`));
    } else {
        newElem.appendChild(createP(`The ${codeInline(unusedText + "()")} function returns a ${returnType}. When ${codeInline(unusedText + "()")} is 
            called on line ${lineNumber}, it&apos;s return value is not saved or used, so it will be lost.`));
    }
    newElem.appendChild(createP("One way to save the result of a function call is to assign it to a variable."));

    // Interactive
    newElem.appendChild(createH2("Example"));
    newElem.appendChild(createP("Read the code below:"));
    newElem.appendChild(miniIDE(['def square(num):','\treturn num * num', '', 'square(2)']));
    newElem.appendChild(createP(`The ${codeInline("square()")} function returns a number. The function is called on line 3. 
            It is passed 2 as an argument. The result of the function call will be 4 but 
            the value is not saved so it is lost. A simple way to save the value is to assign it to a variable:`));
    newElem.appendChild(miniIDE(['def square(num):','\treturn num * num', '', 'my_var = square(2)']));
    newElem.appendChild(createP(`You can also pass the returned value to a function, such as ${codeInline("print()")}:`));
    newElem.appendChild(miniIDE(['def square(num):','\treturn num * num', '', 'print(square(2))']));

    return newElem;
}