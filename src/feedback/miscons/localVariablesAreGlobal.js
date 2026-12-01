import { codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, LINE_NUMBER, findAndConvertUrlParam } from "../utils";

export const localVariablesAreGlobal = misconInfo => {
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const localFunctions = misconInfo.has("localFunction") ? misconInfo.getAll("localFunction") : [];
    const varName = findAndConvertUrlParam(misconInfo, "text");

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    newElem.appendChild(createH1(`${codeInline(varName)} on line ${lineNumber} is undefined`));
    newElem.appendChild(createP(`Did you forget to assign ${codeInline(varName)} a value? If so, you can fix this error by assigning a value to ${codeInline(varName)} before using it on line ${lineNumber}.`))

    if (localFunctions.length === 1 && localFunctions[0] !== "NA") {
        newElem.appendChild(createH2(`Why doesn&apos;t ${codeInline(varName)} on line ${lineNumber} get it&apos;s value from ${codeInline(varName)} in ${codeInline(localFunctions[0] + "()")}?`));
        newElem.appendChild(createP(`The answer is <strong>scope</strong>. Variables defined in functions have <strong>local scope</strong>. This means 
                they only exist in the function where they were defined.`));
        newElem.appendChild(createP(`In your code, ${codeInline(varName)} in ${codeInline(localFunctions[0] + "()")} is <strong>local</strong> to 
                the function ${codeInline(localFunctions[0] + "()")}.`));
        newElem.appendChild(createP(`The code on line ${lineNumber} is in <strong>global</strong> scope. Code in global scope is outside of a function and cannot access code in local scope. Python 
                considers ${codeInline(varName)} on line ${lineNumber} to be a completely different variable from ${codeInline(varName)} in ${codeInline(localFunctions[0] + "()")}.`));
        newElem.appendChild(createP("The examples below provide hints for how to fix scope issues."));
    }
    else if (localFunctions.length === 1 && localFunctions[0] === "NA") {
        newElem.appendChild(createH2(`But there is already a variable called ${codeInline(varName)} defined in my code...`));
        newElem.appendChild(createP(`Python views ${codeInline(varName)} on line ${lineNumber} as different to the other ${codeInline(varName)} because of <strong>scope</strong>. Variables defined in functions 
                have <strong>local scope</strong>. This means they only exist in the function where they were defined.`));
        newElem.appendChild(createP(`In your code, line ${lineNumber} is in <strong>global</strong> scope. Code in global scope is outside of a function and cannot access code in local scope. Python 
                considers ${codeInline(varName)} on line ${lineNumber} to be a completely different variable from ${codeInline(varName)} in local scope.`)); 
        newElem.appendChild(createP("The examples below provide hints for how to fix scope issues."));      
    }
    else if (localFunctions.length > 1) {
        newElem.appendChild(createH2(`But there is already a variable called ${codeInline(varName)} defined in my code...`));
        newElem.appendChild(createP(`Python views ${codeInline(varName)} on line ${lineNumber} as different to the other ${codeInline(varName)} variables because of <strong>scope</strong>. Variables defined in functions 
                have <strong>local scope</strong>. This means they only exist in the function where they were defined.`));
        newElem.appendChild(createP(`In your code, line ${lineNumber} is in <strong>global</strong> scope. Code in global scope is outside of a function and cannot access code in local scope. Python 
                considers ${codeInline(varName)} on line ${lineNumber} to be a completely different variable from ${codeInline(varName)} in local scope.`)); 
        newElem.appendChild(createP("The examples below provide hints for how to fix scope issues."));  
    }
    newElem.appendChild(createH2("Examples"));
    newElem.appendChild(createP("Run the code below and take note of the error message:"));
    newElem.appendChild(miniIDE(['def squared(x):', '\treturn x * x', '', 'print(squared(x))']));
    newElem.appendChild(createP(`The error occurs because ${codeInline("x")} on line 4 has not been assigned a value in this scope. This error can easily be fixed by 
        assigning ${codeInline("x")} a value before it is called:`));
    newElem.appendChild(miniIDE(['def squared(x):', '\treturn x * x', '', 'x = 100', 'print(squared(x))']));
    newElem.appendChild(createP("This next example is a little different:"));
    newElem.appendChild(miniIDE(['def one_to_n(n):', '\ttotal = 0', '\tfor i in range(1, n + 1, 1):', '\t\ttotal += i', '', 'one_to_n(10)', 'print(total)']));
    newElem.appendChild(createP(`This time the error occurs because the programmer has tried to access the variable ${codeInline("total")} which only exists inside the ${codeInline("one_to_n()")} function. To fix this, 
        return ${codeInline("total")} from the function and assign it to a different variable outside of the function:`));
    newElem.appendChild(miniIDE(['def one_to_n(n):', '\ttotal = 0', '\tfor i in range(1, n + 1, 1):', '\t\ttotal += i', '\treturn total', '', 'test = one_to_n(10)', 'print(test)']));
    return newElem;
}