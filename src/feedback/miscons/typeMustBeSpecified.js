import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, findAndConvertUrlParam, createUl } from "../utils";

/** URL Params */
const argTypeParam = "argType";
const convertedTypeParam = "convertedType";
const convertedValueParam = "convertedValue";

const getArticle = val => {
    if (["a", "e", "i", "o", "u"].some(v => v === val.charAt(0))) {
        return "an";
    }
    return "a";
}

const typeFunc = result => {
    switch (result){
        case "string":
            return codeInline("str()");
        default:
            return codeInline(result + "()");
    }
}

export const typeMustBeSpecified = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const convertedType = findAndConvertUrlParam(misconInfo, convertedTypeParam);
    const convertedValue = findAndConvertUrlParam(misconInfo, convertedValueParam);
    const text = findAndConvertUrlParam(misconInfo, "text");

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1("Unnecessary type conversion"));

    newElem.appendChild(createP(`On line ${lineNumber}, ${typeFunc(convertedType)} is called 
        to convert ${codeInline(convertedValue)} to ${getArticle(convertedType)} ${convertedType}:`));
    newElem.appendChild(createCodeBlock(text));
    newElem.appendChild(createP(`${codeInline(convertedValue)} is already ${getArticle(convertedType)} ${convertedType} so it is not necessary to 
        convert it.`));
    newElem.appendChild(createH2("More detail"));

    newElem.appendChild(createP(`Python uses <strong>dynamic typing</strong> to figure out the data type of variables and other values. This means that you do not need to specify the data type of a value.`));
    newElem.appendChild(createP(`It is only necessary to use one of Python&apos;s type conversion functions (e.g. ${codeInline("int()")}, ${codeInline("float()")}, or ${codeInline("str()")}) if 
        the data type needs to change.`));
    newElem.appendChild(createP(`You should never need to use a type conversion function with a literal 
        value. If you are unsure of the type of a variable or a value returned by a function, you can 
        use the ${codeInline("type()")} function to check it. Run the code below to see the data type of 
        the number 10. Then, try calling the ${codeInline("type()")} function with different values (replace 
        the number 10 with other values and run the code again). Some suggestions 
            are below the text area.`));
    newElem.appendChild(miniIDE(["print(type(10))"]));
    newElem.appendChild(createP(`Try printing out the type of each of these values:`));
    newElem.appendChild(createUl(["10", "25.5", "False", '"hello"']));
    newElem.appendChild(createP(`Here is an example where it <em>is</em> necessary to convert the data type of a value:`));
    newElem.appendChild(miniIDE(['# Before', '', 'age = input("Enter your age: ")', 'dog_age = age * 7', 'print("You are", dog_age, "in dog years")']));
    newElem.appendChild(createP(`If you run the code, you will see the age you enter at the prompt printed 7 times in a line, instead of the calculated age in 
            dog years. This occurs because the ${codeInline("input()")} function always returns a 
            string, even if the user enters a number. Multiplying a string by an integer, ${codeInline("n")}, creates a new string with 
            the original string repeated ${codeInline("n")} times. This 
            can be fixed by using the ${codeInline("int()")} or ${codeInline("float()")} function to convert 
            the input string to a number:`));
    newElem.appendChild(miniIDE(['# After', '', 'age = int(input("Enter your age: "))', 'dog_age = age * 7', 'print("You are", dog_age, "in dog years")']));
    return newElem;
}