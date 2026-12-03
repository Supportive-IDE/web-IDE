import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, findAndConvertUrlParam } from "../utils";

const textParam = "text";
const unusedMethodParam = "unusedMethod";
const unusedReturnTypeParam = "unusedReturnType";
const stringValueParam = "stringValue";

export const stringMethodsModifyTheString = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const fullText = findAndConvertUrlParam(misconInfo, textParam);
    const unusedMethod = codeInline(findAndConvertUrlParam(misconInfo, unusedMethodParam) + "()");
    const unusedReturnType = findAndConvertUrlParam(misconInfo, unusedReturnTypeParam);
    const stringValue = codeInline(findAndConvertUrlParam(misconInfo, stringValueParam));

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1("String methods don&apos;t change the string"));
    newElem.appendChild(createP(`The code on line ${lineNumber} calls the ${unusedMethod} method on ${stringValue}:`));
    newElem.appendChild(createCodeBlock(fullText));
    newElem.appendChild(createP(`String methods like ${unusedMethod} do not change the string. They return a new value instead. This means the code above 
            will not change ${stringValue}.`));
    newElem.appendChild(createP(`Save the new ${unusedReturnType} created by ${unusedMethod} to a variable. You can create a new variable or reuse ${stringValue}.`));
    newElem.appendChild(createCodeBlock(['test = "abc"', '', 'test.upper() # This code does not change test', 
                            'new_var = test.upper() # Creates a new variable with the value "ABC"', 
                            'test = test.upper() # Changes the value of test to "ABC"']));
    newElem.appendChild(createH2("Try it out")); 
    newElem.appendChild(createP(`The ${codeInline("swapcase()")} method swaps the case of each letter in a string. In this code, the method has no 
        effect because it is not saved to a variable:`)); 
    newElem.appendChild(miniIDE(['my_string = "Hello, World!"', ' ', 'my_string.swapcase() # This code has no effect', 'print(my_string)']));                  
    newElem.appendChild(createP(`Assigning the result of ${codeInline("swapcase()")} to ${codeInline("my_string")} fixes the issue:`));
    newElem.appendChild(miniIDE(['my_string = "Hello, World!"', ' ', 'my_string = my_string.swapcase() # Saves the result of swapcase()', 'print(my_string)'])); 
    return newElem;
}