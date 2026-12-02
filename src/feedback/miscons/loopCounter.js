import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, getParamValue } from "../utils";

export const loopCounter = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const loopVariable = codeInline(getParamValue("loopVarName", "", misconInfo));
    const forDefinition = getParamValue("definitionText", "", misconInfo);
    const modificationText = getParamValue("modificationText", "", misconInfo); 

    const isCounting = forDefinition.search(/range[ ]*\(/) >= 0 || forDefinition.search(/enumerate[ ]*\(/) >= 0;

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`Avoid changing the value of a ${codeInline("for")} loop variable`));
    newElem.appendChild(createP(`The &quot;loop variable&quot; in this ${codeInline("for")} loop is ${loopVariable}:`))
    newElem.appendChild(createCodeBlock(forDefinition));
    newElem.appendChild(createP(`On line ${lineNumber}, ${loopVariable} is given a new value:`))
    newElem.appendChild(createCodeBlock(modificationText));
    newElem.appendChild(createP(`This change has no effect because the ${codeInline("for")} loop automatically sets the next value of ${loopVariable} at the start of the next iteration.`));
    if (isCounting) {
        newElem.appendChild(createP(`If you wanted to change ${loopVariable} to move the ${codeInline("for")} loop to the next step, you can remove line ${lineNumber}. Python will handle 
                    this for you.`));
        newElem.appendChild(createP("Here is an example:"));
        newElem.appendChild(createCodeBlock(['for i in range(5):', '\tprint(i)', '\ti += 1 # This line is unnecessary', '', '# Better', 'for i in range(5):', '\tprint(i)']));
        newElem.appendChild(createH2("Try it out"));
        newElem.appendChild(createP(`Python will automatically increase ${codeInline("i")} in this loop so the code on line 5 is not needed:`));
        newElem.appendChild(miniIDE(['total = 0', '', 'for i in range(10):', '\ttotal += i', '\ti += 1 # This is unnecessary', '', 'print(total)']));
        newElem.appendChild(createP("Here is an improved version without the extra line of code:"));
        newElem.appendChild(miniIDE(['total = 0', '', 'for i in range(10):', '\ttotal += i', '', 'print(total)']));
        newElem.appendChild(createP("If you run both examples, you will see the output is the same."));
    } else {
        newElem.appendChild(createP(`How to fix this issue depends on what you are trying to do. You may be able to delete line ${lineNumber} or you may need to try something different.`));
        newElem.appendChild(createH2("Example - Changing all the items in a list"));
        newElem.appendChild(createP(`The purpose of the code below is to multiply each number in ${codeInline("my_list")} by 2. ${codeInline("num")} is the ${codeInline("for")} loop variable. Python will automatically give ${codeInline("num")} the value of an item in the list.`));
        newElem.appendChild(miniIDE(['my_list = [1, 2, 3]', '', '# Double each number in my_list', 'for num in my_list: # gets each item in the list', '\tnum = num * 2 # This will not work', '', 'print(my_list) # Should print [2, 4, 6]']));
        newElem.appendChild(createP(`If you ran the code above, you will see that the output is wrong. The loop does not change ${codeInline("my_list")}. This is because ${codeInline("num")} is not an actual item in the list. It just has 
            the same value. Changing ${codeInline("num")} on line 5 has no effect on the list.`));
        newElem.appendChild(createP(`To change the item in the list, we need to use the right syntax to assign it a new value. We need to change the ${codeInline("for")} loop to count 
            the <em>index</em> of each item in the list:`));
        newElem.appendChild(miniIDE(['my_list = [1, 2, 3]', '', '# Double each number in my_list', 'for i in range(len(my_list)): # gets each index in the list', '\tmy_list[i] = my_list[i] * 2 # This will work', '', 'print(my_list) # Should print [2, 4, 6]']));
    }

    return newElem;
}