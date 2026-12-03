import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, findAndConvertUrlParam } from "../utils";

const textParam = "text";
const typeFuncParam = "typeFunction";
const returnTypeParam = "returnType";
const argumentParam = "argument";

export const typeConversionModifiesArgument = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const fullText = findAndConvertUrlParam(misconInfo, textParam);

    const typeFunction = codeInline(findAndConvertUrlParam(misconInfo, typeFuncParam) + "()");
    const returnType = findAndConvertUrlParam(misconInfo, returnTypeParam);
    const argument = codeInline(findAndConvertUrlParam(misconInfo, argumentParam));

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`${typeFunction} won&apos;t change ${argument}`));
    newElem.appendChild(createP(`The code on line ${lineNumber} calls ${typeFunction} on ${argument}:`));
    newElem.appendChild(createCodeBlock(fullText));
    newElem.appendChild(createP(`Type conversion functions like ${typeFunction} do not change the data type of the argument. They return a new value instead. This means the code above 
            will not change ${argument}.`));
    newElem.appendChild(createP(`Save the new ${returnType} created by ${typeFunction} to a variable. You can create a new variable or reuse an existing one.`));
    newElem.appendChild(createCodeBlock(['test = "123"', '', 'int(test) # This code does not change test', 
                            'new_var = int(test) # Creates a new integer variable with the value 123', 
                            'test = int(test) # Changes test to an integer, 123']));
    newElem.appendChild(createH2("Try it out"));
    newElem.appendChild(createP(`${codeInline("float()")} converts the value of an argument to a float. In the code below, the function has no 
        effect because it is not saved to a variable:`));
    newElem.appendChild(miniIDE(['price = "12.99"', ' ', 'float(price) # This code has no effect', 'print("price is a", type(price)) # Prints the data type of price']));
    newElem.appendChild(createP(`Assigning the result of ${codeInline("float()")} to ${codeInline("price")} fixes the issue:`));
    newElem.appendChild(miniIDE(['price = "12.99"', ' ', 'price = float(price) # Saves the result of float()', 'print("price is a", type(price)) # Prints the data type of price']));

    return newElem;
}