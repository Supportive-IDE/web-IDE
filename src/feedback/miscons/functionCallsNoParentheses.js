import { codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue } from "../utils";

/** URL params */
const funcNameParam = "funcName";
const funcTypeParam = "funcType";

// Also handles ParenthesesOnlyIfArgument
export const functionCallsNoParentheses = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const funcName = getParamValue(funcNameParam, "", misconInfo);
    const funcType = getParamValue(funcTypeParam, "", misconInfo);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`Add ${codeInline("()")} after ${codeInline(funcName)} to call the function`));
    newElem.appendChild(createP(`${codeInline(funcName)} is used on line ${lineNumber} without parentheses. If you meant to call the ${funcType === "userDefinedFunction" ? "function" : "Python function"} with the same name, 
        add ${codeInline("()")} after the name and pass any expected arguments.`));
    newElem.appendChild(createP(`Note: In Python, functions can be passed as arguments or assigned to variables like any other value. 
            If this was the intention on line ${lineNumber}, then leave the code as it is.`));
    newElem.appendChild(createH2("An example"));
    newElem.appendChild(createP("Run the code below:"));
    if (funcType === "userDefinedFunction") {
        newElem.appendChild(miniIDE(['# Incorrect', ' ','def squared(x):', '\treturn x * x', '', 'num = int(input("Enter a whole number: "))', 'result = squared', 'print(num, "squared is", result)']));
        newElem.appendChild(createP(`In the last line of output, notice that the ${codeInline("result")} variable&apos;s value is ${codeInline("<function squared>")}. This is because the programmer has forgotten to include 
                    the parentheses and argument when calling ${codeInline("squared")} on line 5. Because of this, the function is not called but is assigned to the variable ${codeInline("result")}.`));
        newElem.appendChild(createP("Here is the corrected code. Line 5 has changed."));
        newElem.appendChild(miniIDE(['# Correct', ' ','def squared(x):', '\treturn x * x', '', 'num = int(input("Enter a whole number: "))', 'result = squared(num)', 'print(num, "squared is", result)']));
    } else {
        newElem.appendChild(miniIDE(['# Incorrect', ' ','name = input', 'print("Hello, ", name)']));
        newElem.appendChild(createP(`In the last line of output, notice that the ${codeInline("name")} variable&apos;s value is ${codeInline("<built-in function input>")}. This is because the programmer has forgotten to include 
                    the parentheses and argument when calling ${codeInline("input")} on line 1. Because of this, the function is not called but is assigned to the variable ${codeInline("name")}.`));
        newElem.appendChild(createP(`Here is the corrected code. Line 1 has changed.`));
        newElem.appendChild(miniIDE(['# Correct', ' ','name = input("What is your name? ")', 'print("Hello, ", name)']));
    }

    return newElem;
}

