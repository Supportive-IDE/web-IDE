import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, getParamValue } from "../utils";

export const forLoopVarIsLocal = misconInfo => {
    let loopVariable = getParamValue("loopVariable", "", misconInfo);
    loopVariable = loopVariable !== "" ? codeInline(loopVariable) : "the loop variable";
    const forDefinition = misconInfo.has("forDefinition") ? misconInfo.get("forDefinition") : "";
    const overwrittenVarLine = misconInfo.has("overwrittenVarLine") ? Number(misconInfo.get("overwrittenVarLine")) : -1;
    const overwrttenIsDefinition = misconInfo.has("overwrittenIsDefinition") ? misconInfo.get("overwrittenIsDefinition") == "true" : false;

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    if (overwrttenIsDefinition) {
        newElem.appendChild(createH1("For loop variables don&apos;t need to be defined outside the loop"));
        newElem.appendChild(createP(`The &quot;loop variable&quot; in this ${codeInline("for")} loop is ${loopVariable}:`));
        newElem.appendChild(createCodeBlock(forDefinition));
        newElem.appendChild(createP(`The value of a ${codeInline("for")} loop variable is set by the ${codeInline("for")} loop. This means you do not 
            need to define ${loopVariable} on line ${overwrittenVarLine}.`));
        newElem.appendChild(createH2("Try it out"));
        newElem.appendChild(createP(`In this example, the ${codeInline("for")} loop variable, ${codeInline("i")}, is defined before the loop 
            on line 1.`));
        newElem.appendChild(miniIDE(['i = 0 # This definition is not needed', '', 'for i in range(3):', '\tprint(i)']));
        newElem.appendChild(createP("Here is the same example without the extra definition. Run the code. You will see it produces the same output as before."));
        newElem.appendChild(miniIDE(['# Better', '', 'for i in range(3):', '\tprint(i)']));
    } else { // This is captured by TargetInitialisedOutsideLoop?
        newElem.appendChild(createH1("A for loop changes the value of an existing variable"));
        newElem.appendChild(createP(`The &quot;loop variable&quot; in this ${codeInline("for")} loop is ${loopVariable}:`));
        newElem.appendChild(createCodeBlock(forDefinition));
        newElem.appendChild(createP(`Your code already contains a variable called ${loopVariable}. Its value was last set on line ${overwrittenVarLine}. The 
            ${codeInline("for")} loop will change the value of the existing variable. If this is not your intention, give 
            the ${codeInline("for")} loop variable a unique name.`));
        newElem.appendChild(createH2("Try it out"));
        newElem.appendChild(createP(`In this example, ${codeInline("i")} is set to 200 on line 2. The ${codeInline("for")} loop changes the value 
            of ${codeInline("i")} on each iteration. Run the code and notice that ${codeInline("i")} is 2 after the loop.`));
        newElem.appendChild(miniIDE(['# Before', 'i = 200', '', 'for i in range(3):', '\tprint(i)', '', 'print("i is", i, "after the loop")']));
        newElem.appendChild(createP(`Changing the name of the loop variable leaves the value of ${codeInline("i")} unchanged:`));
        newElem.appendChild(miniIDE(['# After', 'i = 200', '', 'for u in range(3):', '\tprint(u)', '', 'print("i is", i, "after the loop")']));
    }

    return newElem;
}