import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, findAndConvertUrlParam, LINE_NUMBER } from "../utils";

export const returnWaitsForLoop = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const loopType = codeInline(findAndConvertUrlParam(misconInfo, "loopType"));
    const isExhaustive = findAndConvertUrlParam(misconInfo, "exitLevel") === "allBranchesOfExhaustiveConditional";

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1("Return statements cause a loop to end"));

    if (isExhaustive) {
        newElem.appendChild(createP(`The code in the ${loopType} loop beginning on line ${lineNumber} will only run once. This is because the loop 
                    contains an ${codeInline("if...")} block that has a ${codeInline("return")} in 
                    every branch. The ${codeInline("if...")} block has a branch for all possible conditions, so 
                    Python will always reach a ${codeInline("return")} the first time the loop runs.`));
        newElem.appendChild(createP(`To fix this, you might be able to remove the ${codeInline("else")} branch and replace it 
                with a ${codeInline("return")} outside the loop.`));
        newElem.appendChild(createP("Here is an example:"));
        newElem.appendChild(createCodeBlock([
                    'def contains_a(name):', '\t # Incorrect', '\tfor letter in name:', '\t\tif letter == "a" or letter == "A":', 
                    '\t\t\treturn True', '\t\telse:', '\t\t\treturn False', '', 'def contains_b(name):', '\t # Correct', 
                    '\tfor letter in name:', '\t\tif letter == "b" or letter == "B":', 
                    '\t\t\treturn True', '\treturn False'
                ]));
    } else {
        newElem.appendChild(createP(`The ${codeInline("return")} on line ${lineNumber} causes a ${loopType} loop to only run once. This is because Python 
                will always reach the ${codeInline("return")} the first time the loop runs.`));
        newElem.appendChild(createP(`How to fix this depends on what you are trying to do. If the function should not ${codeInline("return")} until 
            after the loop has finished, move ${codeInline("return")} outside the loop.`));
        newElem.appendChild(createP("Here is an example:"));
        newElem.appendChild(createCodeBlock([
                'def contains_a(name):', '\t # Incorrect', '\tfor letter in name:', '\t\tif letter == "a" or letter == "A":', 
                '\t\t\treturn True', '\t\treturn False # This line will always run', '', 'def contains_b(name):', '\t # Correct', 
                '\tfor letter in name:', '\t\tif letter == "b" or letter == "B":', 
                '\t\t\treturn True', '\treturn False'
            ]));
    }
    newElem.appendChild(createH2("An example"));
    newElem.appendChild(createP(`Run the code below. The output shows that only the first item in the list passed to ${codeInline("under_ten()")} is checked:`));
    newElem.appendChild(miniIDE(['def under_ten(ages):', '\t # Incorrect', '\tfor age in ages:', '\t\tprint("Checking age:", age)', '\t\tif age < 10:', 
                    '\t\t\treturn True', '\t\telse:', '\t\t\treturn False', '', 'result = under_ten([18, 9, 12, 11])', 'print("An age less than 10 was found:", result)']));
    newElem.appendChild(createP(`The ${codeInline("return")} on line 8 causes the function to end before it checks all values in the list. To fix this, 
        we can move the second ${codeInline("return")} outside the ${codeInline("for")} loop:`));
    newElem.appendChild(miniIDE(['def under_ten(ages):', '\t # Incorrect', '\tfor age in ages:', '\t\tprint("Checking age:", age)', '\t\tif age < 10:', 
                    '\t\t\treturn True', '\treturn False', '', 'result = under_ten([18, 9, 12, 11])', 'print("An age less than 10 was found:", result)']));
    newElem.appendChild(createP("Now the loop can continue until it finds a number under 10 or it has checked all numbers."));

    return newElem;
}