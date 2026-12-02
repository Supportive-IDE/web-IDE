import { codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue } from "../utils";

export const paramMustBeAssignedInFunction = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)): -1;
    const paramName = getParamValue("paramName", "", misconInfo);
    let functionName = getParamValue("functionName", "", misconInfo);
    functionName = functionName !== "" ? codeInline(functionName + "()") : "the function";

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`The value of ${paramName !== "" ? `the argument ${codeInline(paramName)}` : "an argument"} is replaced before it can be used`));
    newElem.appendChild(createP(`${codeInline(paramName)} is a parameter, which means its value is set when ${functionName} is called. However, on 
        line ${lineNumber}, this value is replaced. This means that the value passed in to ${codeInline(paramName)} will 
        not have any effect in the function.`));
    newElem.appendChild(createH2("How to fix?"));
    newElem.appendChild(createP("Avoid setting the value of a parameter inside a function, at least before the parameter has been used. This will allow the code that calls the function to set the parameter value, making the function more reusable."));
    newElem.appendChild(createP("Read the code below:"));
    newElem.appendChild(miniIDE(['# Before', '', 'def farenheit_to_celsius(f):', '\tf = float(input("Enter the temperature in Farenheit: "))',
                                '\treturn (f - 32) * 5/9', '','print(farenheit_to_celsius(32))'
        ]));
    newElem.appendChild(createP(`The value of ${codeInline("f")} is replaced on line 2. This means that the value passed 
        to ${codeInline("f")} when the function is called on line 5 is ignored.`));
    newElem.appendChild(createP(`To fix this issue, remove the line of code that replaces ${codeInline("f")}:`));
    newElem.appendChild(miniIDE(['# After', '', 'def farenheit_to_celsius(f):',
                                '\treturn (f - 32) * 5/9', '','print(farenheit_to_celsius(32))'
        ]));
    newElem.appendChild(createP(`If the programmer still wants to ask the user to enter a temperature, they can put this code outside the 
            function then pass the user&apos;s value to the function when it is called:`));
    newElem.appendChild(miniIDE(['def farenheit_to_celsius(f):',
                                '\treturn (f - 32) * 5/9', '', 'temp = float(input("Enter the temperature in Farenheit: "))', 'print(farenheit_to_celsius(temp))'
        ]));

    return newElem;
}