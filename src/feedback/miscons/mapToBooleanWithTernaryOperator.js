import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue } from "../utils";

/** URL params */
const textParam = "text";
const parentTextParam = "parentText";
const parentEntityParam = "parentEntity";
const conditionParam = "boolExp";

const usageOption = {
    valueAssigned: "assignment",
    valueReturned: "return"
}

export const mapToBooleanWithTernaryOperator = misconInfo => {
    const ternaryText = getParamValue(textParam, "", misconInfo);
    const booleanExpression = getParamValue(conditionParam, "", misconInfo);
    const parentText = getParamValue(parentTextParam, "", misconInfo);
    const parentEntity = getParamValue(parentEntityParam, "", misconInfo);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`${codeInline(ternaryText)} is the same as ${codeInline(booleanExpression)}`));
    newElem.appendChild(createP(`This code ${parentEntity === usageOption.valueReturned ? "returns" : "assigns"} a value that 
                is the same as the ternary condition, ${codeInline(booleanExpression)}:`));
    newElem.appendChild(createCodeBlock(parentText));
    newElem.appendChild(createP(`This means that the condition can be ${parentEntity === usageOption.valueReturned ? "returned" : "assigned"} directly.`));
    newElem.appendChild(createP("Here is a similar example:"));
    if (parentEntity === usageOption.valueReturned) {
        newElem.appendChild(createCodeBlock(['# Unnecessary ternary', 'return True if price < 100 else False', '', '# Better', 'return price < 100']));
        newElem.appendChild(createH2("Try it out"));
        newElem.appendChild(createP(`The value returned by the ternary in ${codeInline("check_height()")} will always be the same as ${codeInline("height_in_cm > 100")}.`));
        newElem.appendChild(miniIDE(['# Before', ' ', 'def check_height(user_in):', '\theight_in_cm = int(user_in)', '\treturn True if height_in_cm > 100 else False', '', 'height = int(input("Enter your height in CM: "))', 'print(check_height(height))']));
        newElem.appendChild(createP("This means that the ternary can be removed and the condition can be returned directly:"));
        newElem.appendChild(miniIDE(['# After', ' ', 'def check_height(user_in):', '\theight_in_cm = int(user_in)', '\treturn height_in_cm > 100', '', 'height = int(input("Enter your height in CM: "))', 'print(check_height(height))']));
    } else {
        newElem.appendChild(createCodeBlock(['# Unnecessary ternary', 'on_sale = True if price < 100 else False', '', '# Better', 'on_sale = price < 100']));
        newElem.appendChild(createH2("Try it out"));
        newElem.appendChild(createP(`The value of ${codeInline("is_tall_enough")} will always be the same as ${codeInline("height_in_cm > 100")}.`));
        newElem.appendChild(miniIDE(['# Before', ' ','height = int(input("Enter your height in CM: "))', 'is_tall_enough = True if height > 100 else False', 'print(is_tall_enough)']));
        newElem.appendChild(createP(`This means that the ternary can be removed and ${codeInline("height_in_cm > 100")} can be directly assigned to ${codeInline("is_tall_enough")}:`));
        newElem.appendChild(miniIDE(['# After', ' ','height = int(input("Enter your height in CM: "))', 'is_tall_enough = height > 100', 'print(is_tall_enough)']));
    }
    
    return newElem;
}