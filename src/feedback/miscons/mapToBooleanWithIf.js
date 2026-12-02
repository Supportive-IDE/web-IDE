import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue } from "../utils";

/** URL params */
const textParam = "text";
const formParam = "form";
const varAssignedParam = "variableAssigned";
const conditionParam = "condition"

const formOption = {
    valueAssigned: "valueAssigned",
    valueReturned: "valueReturned"
}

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

export const mapToBooleanWithIf = misconInfo => {
    const text = getParamValue(textParam, "", misconInfo);
    const textFormatted = trimSpaces(text);
    const form = getParamValue(formParam, "", misconInfo);
    let varAssigned = getParamValue(varAssignedParam, "", misconInfo);
    varAssigned = varAssigned !== "" ? codeInline(varAssigned) : "the variable";
    let condition = getParamValue(conditionParam, "", misconInfo);
    condition = condition !== "" ? codeInline(condition) : "the condition";

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`This ${codeInline("if... else")} could be replaced by a single line`));
    if (form === formOption.valueAssigned) {
        newElem.appendChild(createP(`The value assigned to ${varAssigned} by this ${codeInline("if... else")} is 
            the same as the value of ${condition}.`));
        newElem.appendChild(createCodeBlock(textFormatted));
        newElem.appendChild(createP(`This means that ${condition} can be assigned to ${varAssigned} directly. The ${codeInline("if... else")} is not needed.`));
        newElem.appendChild(createH2("Example"));
        newElem.appendChild(createP(`Here is a similar example:`));
        newElem.appendChild(createCodeBlock(["if num < 10:", "\tis_under_10 = True", "else:", "\tis_under_10 = False"]));
        newElem.appendChild(createP(`The value assigned to ${codeInline("is_under_10")} is the same as the value of ${codeInline("num < 10")}. 
            So, ${codeInline("num < 10")} can be assigned directly:`));
        newElem.appendChild(createCodeBlock(["is_under_10 = num < 10"]));
    } else {
        newElem.appendChild(createP(`The value returned by this ${codeInline("if... else")} is 
            the same as the value of ${condition}.`));
        newElem.appendChild(createCodeBlock(textFormatted));
        newElem.appendChild(createP(`This means that ${condition} can be returned directly. The ${codeInline("if... else")} is not needed.`));
        newElem.appendChild(createH2("Example"));
        newElem.appendChild(createP(`Here is a similar example:`));
        newElem.appendChild(createCodeBlock(["def less_than_ten(num):", "\tif num < 10:", "\t\treturn True", "\telse:", "\t\treturn False"]));
        newElem.appendChild(createP(`The value returned by the ${codeInline("if... else")} is the same as the value of ${codeInline("num < 10")}.
             So, ${codeInline("num < 10")} can be returned directly:`));
        newElem.appendChild(createCodeBlock(["def less_than_ten(num):", "\treturn num < 10:"]));
    }

    newElem.appendChild(createH2("Try it out"));
    if (form === formOption.valueAssigned) {
        newElem.appendChild(createP(`After the ${codeInline("if... else")} below, the value of ${codeInline("is_tall_enough")} will always be the same as ${codeInline("height > 100")}.`));
        newElem.appendChild(miniIDE(['# Before', ' ','height = int(input("Enter your height in CM: "))', 'if height > 100:', '\tis_tall_enough = True', 'else:', '\tis_tall_enough = False', 'print(is_tall_enough)']));
        newElem.appendChild(createP(`This means that the ${codeInline("if... else")} can be removed 
                    and ${codeInline("height > 100")} can be directly assigned to ${codeInline("is_tall_enough")}:`));
        newElem.appendChild(miniIDE(['# After', ' ','height = int(input("Enter your height in CM: "))', 'is_tall_enough = height > 100', 'print(is_tall_enough)']));

    }
    else {
        newElem.appendChild(createP(`The value returned by the ${codeInline("if... else")} in ${codeInline("check_height()")} will always be the same as ${codeInline("height_in_cm > 100")}.`));
        newElem.appendChild(miniIDE(['# Before', ' ', 'def check_height(user_in):', '\theight_in_cm = int(user_in)', '\tif height_in_cm > 100:', '\t\treturn True', '\telse:', '\t\treturn False', '', 'height = int(input("Enter your height in CM: "))', 'print(check_height(height))']));
        newElem.appendChild(createP(`This means that the ${codeInline("if... else")} can be removed and ${codeInline("height_in_cm > 100")} can be 
                    returned directly:`));
        newElem.appendChild(miniIDE(['# After', ' ', 'def check_height(user_in):', '\theight_in_cm = int(user_in)', '\treturn height_in_cm > 100', '', 'height = int(input("Enter your height in CM: "))', 'print(check_height(height))']));
    }

    return newElem;
}