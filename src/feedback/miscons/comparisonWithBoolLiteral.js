import { codeBlock, codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER } from "../utils"

export const comparisionWithBoolLiteral = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const comparison = misconInfo.has("text") ? misconInfo.get("text") : "";
    const boolValue = misconInfo.has("boolValue") ? misconInfo.get("boolValue") : "";
    const boolLiteral = misconInfo.has("boolLiteral") ? misconInfo.get("boolLiteral") : "";

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    
    // Heading
    if (boolLiteral === "True") {
        newElem.appendChild(createH1(`${codeInline("== True")} is not needed`));
    } else {
        newElem.appendChild(createH1(`${codeInline(comparison)} is the same as ${codeInline(`not ${boolValue}`)}`));
    }

    // Initial explanation
    newElem.appendChild(createP(`${codeInline(boolValue)} is a boolean expression. Its value is either ${codeInline("True")} or ${codeInline("False")}. The 
    comparison on line ${lineNumber} is also a boolean expression. Its value is either ${codeInline("True")} or ${codeInline("False")}.`));

    newElem.innerHTML += codeBlock(comparison);

    if (boolLiteral === "True") {
        newElem.appendChild(createP(`The value of the comparison will be the same as the value of ${codeInline(boolValue)}. This means the comparison is not needed. You can just use ${codeInline(boolValue)} instead.`));
        newElem.appendChild(createP(`Here is a similar example:`));
        newElem.innerHTML += codeBlock(['ready = True', '', '# Unnecessary comparison', 'if ready == True:', '\tprint("I am ready!")', '', '# Better', 'if ready:', '\tprint("I am ready!")']);
    } else {
        newElem.appendChild(createP(`The value of the comparison will be the same as the value of ${codeInline(`not ${boolValue}`)}. This means the comparison is not needed. You can just use ${codeInline(`not ${boolValue}`)} instead.`));
        newElem.appendChild(createP(`Here is a similar example:`));
        newElem.innerHTML += codeBlock(['ready = False', '', '# Unnecessary comparison', 'if ready == False:', '\tprint("I am not ready!")', '', '# Shorter', 'if not ready:', '\tprint("I am not ready!")']);
    }

    newElem.appendChild(createH2("Try it out"));
    newElem.appendChild(createP(`The code below shows both ways to check if a boolean value is ${codeInline("True")}. Run the code and check that both options print the same value.`));
    newElem.appendChild(miniIDE(['is_the_weekend = True', '', 'print(is_the_weekend == True)', 'print(is_the_weekend)']));
    newElem.appendChild(createP(`Try setting ${codeInline("is_the_weekend")} to ${codeInline("False")}. Both options will still print the same output.`));
    newElem.appendChild(createP(`The code below shows two ways to check if a boolean value is ${codeInline("False")}.`));
    newElem.appendChild(miniIDE(['is_the_weekend = True', '', 'print(is_the_weekend == False)', 'print(not is_the_weekend)']));

    return newElem;
}