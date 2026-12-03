import { codeInline, createCodeBlock } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { createH1, createH2, createP, findAndConvertUrlParam, createH3 } from "../utils";


/** URL params */
const variant = "variant";
const expressionNoValueType = "expressionNoValueType";
const expressionNoValueUsage = "expressionNoValueUsage";
const expressionNoValueText = "expressionNoValueText";
const expressionNoValueTarget = "expressionNoValueTarget";
const isFuncPrintNoReturn = "isFuncPrintNoReturn";
const expressionUnusedType = "expressionUnusedType";
const expressionUnusedText = "expressionUnusedText";
const isFuncPrintsAndReturns = "isFuncPrintsAndReturns";


/** PrintSameAsReturn option constants */
// How is the "None" type used? AssignedNone only
const usage = {
    assignment: "assignment",
    print: "print",
    functionArgument: "functionArgument",
    comparison: "comparison",
    calculation: "calculation",
    return: "return"
}

// What is the category of the expression with no value? Both types
const expressionType = {
    variable: "userDefinedVariable",
    userDefinedFunction: "userDefinedFunction",
    builtInFunction: "builtInFunction"
}

export const printSameAsReturn = misconInfo => {
    const v = findAndConvertUrlParam(misconInfo, variant);

    const newElem = document.createElement("div");
    newElem.classList.add("guidance");

    if (v === "AssignedNoReturn") {
        fillInAssignedNone(newElem, misconInfo);
    } else if (v === "UnusedReturn") {
        fillInUnusedReturn(newElem, misconInfo);
    } else {
        newElem.appendChild(createH1("Oops! Something went wrong..."));
    }

    return newElem;
}

const fillInUnusedReturn = (elem, searchParams) => {
    const expType = findAndConvertUrlParam(searchParams, expressionUnusedType);
    const expressionText = findAndConvertUrlParam(searchParams, expressionUnusedText);
    const isPrintsAndReturns = searchParams.has(isFuncPrintsAndReturns);

    // Heading
    elem.appendChild(createH1(`The return value of ${codeInline(expressionText + "()")} is not used`));
    // Help summary
    if (expType === expressionType.builtInFunction) {
        elem.appendChild(createP(`${codeInline(expressionText + "()")} returns a value by that value is not used when the function is called, so it will 
        be lost. Look up ${codeInline(expressionText + "()")} in the docs to see examples of how to use it.`));
    } else if (isPrintsAndReturns) {
        elem.appendChild(createP(`The ${codeInline(expressionText + "()")} function returns a value and prints it to the terminal. If the return value is 
        not needed, then the return can be deleted—the function will still print. If you would like to print AND return, then it is better to print 
        the returned value from outside the function.`))
    } else {
        elem.appendChild(createP(`The ${codeInline(expressionText + "()")} function returns a value but that value is not saved or used when the function is 
        called, so the result of the call will be lost.`));
    }

    // example - N/A

    // interactive
    if (isPrintsAndReturns) {
        elem.appendChild(createH2("Example"));
        elem.appendChild(createP("Read the code below:"));
        elem.appendChild(miniIDE(['def is_valid_password(pwd):','\tif len(pwd) > 3 and pwd != "123456":',
                                    '\t\tprint("Your password is valid!")','\t\treturn True','\telse:',
                                    '\t\tprint("Not a valid password!")','\t\treturn False','',
                                    'password = input("Choose a password: ")', 'is_valid_password(password)']));
        elem.appendChild(createP(`${codeInline("is_valid_password()")} prints a message before returning a 
            value. The function is called on line 10 but the value is not saved to a variable, so it is lost.`));
        elem.appendChild(createP(`${codeInline("is_valid_password()")} is trying to do two things at once: (1) print a message for 
            the user, and (2) return a value. The code can be improved by making sure ${codeInline("is_valid_password()")} only 
            does one thing. The best approach is to remove the print statement from the function. The rest of the code can  
            decide what to print depending on the returned value:`));
        elem.appendChild(miniIDE(['def is_valid_password(pwd):','\tif len(pwd) > 3 and pwd != "123456":',
                                    '\t\treturn True','\telse:',
                                    '\t\treturn False','',
                                    'password = input("Choose a password: ")', 'check = is_valid_password(password)',
                                    'if check:', '\tprint("Your password is valid!")',
                                    'else:','\tprint("Your password is invalid!")']));

    } else if (expType !== expressionType.builtInFunction) {
        elem.appendChild(createH2("Example"));
        elem.appendChild(createP("Read the code below:"));
        elem.appendChild(miniIDE(['def square(num):','\treturn num * num', '', 'square(2)']));
        elem.appendChild(createP(`The ${codeInline("square()")} function returns a number. The function is called on line 3, where 
            it is passed 2 as an argument. The result of the function call will be 4 (${codeInline("2 * 2")}) but 
            the value is not saved so it is lost. A simple way to save the value is to assign it to a variable:`));
        elem.appendChild(miniIDE(['def square(num):','\treturn num * num', '', 'my_var = square(2)']));
        elem.appendChild(createP(`You can also pass the returned value to a function, such as ${codeInline("print()")}:`));
        elem.appendChild(miniIDE(['def square(num):','\treturn num * num', '', 'print(square(2))']));
    }
}

const fillInAssignedNone = (elem, searchParams) => {
    const expressionType = findAndConvertUrlParam(searchParams, expressionNoValueType);
    const expressionText = findAndConvertUrlParam(searchParams, expressionNoValueText);
    const assignedNoneUsage = findAndConvertUrlParam(searchParams, expressionNoValueUsage);
    const assignedNoneTarget = findAndConvertUrlParam(searchParams, expressionNoValueTarget);
    const funcPrints = searchParams.has(isFuncPrintNoReturn);

    // Heading
    elem.appendChild(createH1(`${codeInline(expressionText)} has no value`));
    // Help summary

    const addDetail = p => {
        switch (assignedNoneUsage) {
            case usage.print:
                p.innerHTML += ` Passing ${codeInline(expressionText)} to the ${codeInline("print()")} function will 
                print ${codeInline("None")} in the terminal.`;
                if (funcPrints) {
                    p.innerHTML += ` The ${codeInline(`${expressionText.split("(")[0]}()`)} function already prints a value 
                    when it is called so there is no need to pass the function call to ${codeInline("print()")}.`;
                }
                break;
            case usage.assignment:
                p.innerHTML += ` This means the value of ${codeInline(expressionText)} will be ${codeInline("None")} so ${assignedNoneTarget !== "undefined" ? codeInline(assignedNoneTarget) : "the variable it is assigned to"} will be ${codeInline("None")} too.`;
                if (funcPrints) {
                    p.innerHTML += ` One way to fix this is to edit ${codeInline(`${expressionText.split("(")[0]}()`)} so that it returns the value instead of printing it.`;
                    p.innerHTML += `  Another option is to call ${codeInline(`${expressionText.split("(")[0]}()`)} without assigning it to a variable.`;
                }
                break;
            case usage.comparison:
                p.innerHTML += ` To fix this,  
                edit ${codeInline(`${expressionText.split("(")[0]}()`)} so that it returns the value instead of printing it.`;
                break;
            case usage.functionArgument:
                p.innerHTML += ` As a result, the value of the argument that ${codeInline(expressionText)}is passed to will be ${codeInline("None")}.`;
                if (funcPrints) {
                    p.innerHTML += ` If you were expecting ${assignedNoneTarget !== "undefined" ? codeInline(assignedNoneTarget) : "the argument"} to have the value currently printed to the terminal, then you 
                can modify ${codeInline(`${expressionText.split("(")[0]}()`)} to return the value instead of printing it.`
                }
                break;
            case usage.return:
                p.innerHTML += ` This means the value of ${codeInline(expressionText)} will be ${codeInline("None")}, which in turn means the return statement that calls ${codeInline(expressionText)} will also have no value.`
                break;
            default:
                p.innerHTML += ` This means the value of ${codeInline(expressionText)} will be ${codeInline("None")}.`;
        }
    }
    
    if (expressionText.indexOf("print(") === 0) {
        const newP = createP(` The ${codeInline("print()")} function prints a message but it does not have a value.`);
        // get Detail
        addDetail(newP);

        if (expressionType === "assignment" && assignedNoneTarget) {
            newP.innerHTML += ` If you would like to save the message as a variable AND print it, assign the message to ${codeInline(assignedNoneTarget)} then print ${codeInline(assignedNoneTarget)} on a later line.`;
        }
        elem.appendChild(newP);
    } else if (funcPrints) {
        const newP = createP(`${codeInline(expressionText.split("(")[0]) + "()"} prints a message but does not return a value.`);
        // get Detail - add to newP
        addDetail(newP);
        elem.appendChild(newP);
    } else {
        const newP = createP(`${codeInline(expressionText.split("(")[0]) + "()"} does not return a value.`);
        // get Detail - add to newP
        addDetail(newP);
        elem.appendChild(newP);
    }

    // Example
    if (assignedNoneUsage == usage.assignment) {
        elem.appendChild(createH2("Example"));
        elem.appendChild(createP("Here is a similar example:"));
        elem.appendChild(createCodeBlock(['# Incorrect', '', 'def times_two(num):', '\tresult = num * 2', '\tprint(result)', '', '', 'double = times_two(5)']));
        elem.appendChild(createP(`${codeInline("times_two()")} prints but doesn&apos;t return so the value of ${codeInline("double")} will be ${codeInline("None")}. Replacing the ${codeInline("print()")} with 
                    a ${codeInline("return")} fixes the issue:`));
        elem.appendChild(createCodeBlock(['# Correct', '', 'def times_two(num):', '\tresult = num * 2', '\treturn result', '', '', 'double = times_two(5)']));
    }
    else if (assignedNoneUsage === usage.comparison) {
        elem.appendChild(createH2("Example"));
        elem.appendChild(createP("Here is a similar example:"));
        elem.appendChild(createCodeBlock(['# Incorrect', '', 'def times_two(num):', '\tresult = num * 2', '\tprint(result)', '', 'print(times_two(5) == 10)']));
        elem.appendChild(createP(`${codeInline("times_two()")} doesn&apos;t return so  ${codeInline("times_two(5) == 10")} will print ${codeInline("False")}. Replacing the ${codeInline("print()")} in 
                    the function with a ${codeInline("return")} fixes the issue:`));
    }

    // Interactive
    buildAssignedNoneInteractive(elem, assignedNoneUsage, expressionText.indexOf("print(") === 0, assignedNoneTarget);
}

const buildAssignedNoneInteractive = (elem, usageForm, isPrint, target) => {
    //#region helper functions
    const casePrintAssigned = () => {
        elem.appendChild(createH2("Example"));
        elem.appendChild(createP(`In your code, ${codeInline("print()")} is assigned to a variable, ${codeInline(target)}. If you would like ${codeInline(target)} to 
        store the text you have passed to ${codeInline("print()")}, assign the text to ${codeInline(target)} in a separate statement e.g.:`));
        elem.appendChild(createCodeBlock(`${target} = "Your text"`));
        elem.appendChild(createP("If you would also like to print the text to the terminal, you can print the variable on another line e.g.:"));
        
        elem.appendChild(createCodeBlock(`print(${target})`));
        
        elem.appendChild(createP(`If you just want to print the text and don&apos;t need to store it, you can pass it directly to ${codeInline("print()")} without 
        assigning a variable:`));
        elem.appendChild(createCodeBlock(`print("Your text")`));
        elem.appendChild(createH2("More detail"));

        elem.appendChild(createP("Run the code below:"));
        elem.appendChild(miniIDE(`${target} = print("Hello, World!")\nprint(${target})`));

        elem.appendChild(createP(`You should see two lines of output: &quot;Hello, World!&quot; and &quot;None&quot;. 
        The first line is printed by ${codeInline("print()")} on line 1. The second line is printed by the code on line 2, which prints the 
        value of ${codeInline(target)}. This variable will always have the value ${codeInline("None")}, no matter what text is passed to ${codeInline("print()")}. 
        This is because ${codeInline("print()")} does not return a value even though you can see its output in the terminal. Try changing the text 
        passed to ${codeInline("print()")} in line 1 and running the code again. You will see that the second line of output in the terminal will still be ${codeInline("None")}.`));
        
        elem.appendChild(createP("Now run this revised code:"));

        elem.appendChild(miniIDE(`${target} = "Hello, World!"\nprint(${target})`));

        elem.appendChild(createP(`You will see that it still prints the text to the terminal but it no longer prints the extra line, ${codeInline("None")}.`));

        elem.appendChild(createP(`Lastly, if you don&apos;t need to save the text to use it elsewhere, you can just print the text directly. Run the code below. You will 
            see that it has the same output as the previous version.`));

        elem.appendChild(miniIDE('print("Hello, World!")'));
    }

    const caseNotPrintAssigned = () => {
        elem.appendChild(createH2("Try it out"));
        elem.appendChild(createP("Read and run the code below:"));
        elem.appendChild(miniIDE(['# Incorrect', '', 'def check_password_length(pwd):', '\tif len(pwd) < 5:', '\t\tprint("Too short!")', '\telse:', '\t\tprint("Valid length")', '', 'result = check_password_length("12345")', 'print(result)']));
        
        elem.appendChild(createP(`The ${codeInline("check_password_length()")} function does not return anything 
        but it does print a message. When the code runs, two statements are printed: &quot;Valid length&quot; and &quot;None&quot;. The 
        problem is on line 9, where the function call is assigned to ${codeInline("result")}. The function has no return so the value 
        of ${codeInline("result")} will be ${codeInline("None")}.`));

        elem.appendChild(createH3("Option 1"));
        
        elem.appendChild(createP(`The best way to improve the code is to modify ${codeInline("check_password_length()")} to return a Boolean (${codeInline("True")} or ${codeInline("False")}) instead 
        of printing:`));
        elem.appendChild(miniIDE(['def check_password_length(pwd):', '\tif len(pwd) < 5:', '\t\treturn False', '\telse:', '\t\treturn True', '', 'result = check_password_length("12345")','print(result)']));
        
        elem.appendChild(createH3("Option 2"));
        
        elem.appendChild(createP("Another way to improve the code is to keep the function as it was and call it without assigning it to a variable. The downside of this approach is that the result of the length check cannot be used anywhere else in the code:"));

        elem.appendChild(miniIDE(['def check_password_length(pwd):', '\tif len(pwd) < 5:', '\t\tprint("Too short!")', '\telse:', '\t\tprint("Valid length")', '', 'check_password_length("12345")']));

    }

    const caseNotPrintComparison = () => {
        elem.appendChild(createH2("How to fix this?"));
        elem.appendChild(createP(`Try passing just the text that is printed instead of 
                the ${codeInline("print")} function.`));

        elem.appendChild(createH2("More detail"));

        elem.appendChild(createP(`Read the code below. There is a mistake when calling ${codeInline("greeting()")} on line 5.`));

        elem.appendChild(miniIDE(['def greeting(name):', '\tmessage = "Hello, " + name', '\treturn message', '', 'greeting(print("Test"))']));
        elem.appendChild(createP(`If you run the code, you will see two lines of output: &quot;Test&quot; and an error message. The error occurs because 
                the ${codeInline("print()")} function is passed to ${codeInline("greeting()")}. This means the value 
                of ${codeInline("name")} is ${codeInline("None")}. On line 2, Python doesn&apos;t know how to combine a 
                string, ${codeInline('"Hello, "')}, with ${codeInline("None")}, which causes the error message.`));
        elem.appendChild(createP(`To fix the error message, pass the string directly to ${codeInline("greeting()")} as 
            shown below:`));
        elem.appendChild(miniIDE(['def greeting(name):', '\tmessage = "Hello, " + name', '\treturn message', '', 'greeting("Test")']));
        elem.appendChild(createP(`Now the code runs without error but it no longer prints the message returned by ${codeInline("greeting()")}. Here is how to test the function by printing the message it returns:`));

        elem.appendChild(miniIDE(['def greeting(name):', '\tmessage = "Hello, " + name', '\treturn message', '', 'print(greeting("Test"))', 'print(greeting("Abc"))', 'print(greeting("friend"))']));

    }

    const casePrintPassed = () => {
        elem.appendChild(createH2("How to fix this?"));
        elem.appendChild(createP(`Try passing just the text that is printed instead of 
                the ${codeInline("print")} function.`));

        elem.appendChild(createH2("More detail"));
        elem.appendChild(createP(`Read the code below. There is a mistake when calling ${codeInline("greeting()")} on line 5.`));
        elem.appendChild(miniIDE(['def greeting(name):', '\tmessage = "Hello, " + name', '\treturn message', '', 'greeting(print("Test"))']));

        elem.appendChild(createP(`If you run the code, you will see two lines of output: &quot;Test&quot; and an error message. The error occurs because 
                the ${codeInline("print()")} function is passed to ${codeInline("greeting()")}. This means the value 
                of ${codeInline("name")} is ${codeInline("None")}. On line 2, Python doesn&apos;t know how to combine a 
                string, ${codeInline('"Hello, "')}, with ${codeInline("None")}, which causes the error message.`));

        elem.appendChild(createP(`To fix the error message, pass the string directly to ${codeInline("greeting()")} as 
            shown below:`));

        elem.appendChild(miniIDE(['def greeting(name):', '\tmessage = "Hello, " + name', '\treturn message', '', 'greeting("Test")']));

        elem.appendChild(createP(`Now the code runs without error but it no longer prints the message returned by ${codeInline("greeting()")}. Here is how to test the function by printing the message it returns:`));

        elem.appendChild(miniIDE(['def greeting(name):', '\tmessage = "Hello, " + name', '\treturn message', '', 'print(greeting("Test"))', 'print(greeting("Abc"))', 'print(greeting("friend"))']));

    }

    const caseNotPrintPassed = () => {
        //if (isPrint) {
            elem.appendChild(createH2("Example"));

            elem.appendChild(createP("Read and run the code below. Try entering a name in all lowercase:"));
            elem.appendChild(miniIDE([`def format_name(name):`, `\tprint(name.capitalize())`, '', 'def greeting(name):', '\tprint("Hello", name)', '', 'name = input("What\'s your name? ")', 'formatted = format_name(name)', 'greeting(formatted)']));

            elem.appendChild(createP(`The code produces two lines of output after the input prompt. First it prints the name entered by the user with the first letter capitalised. Then it prints &quot;Hello None&quot;. The name is 
                    printed because ${codeInline("format_name()")} prints the formatted name on line 2. &quot;Hello None&quot; is printed by ${codeInline("greeting()")} on 
                    line 5. The name is &quot;None&quot; because ${codeInline("formatted")} is ${codeInline("None")} because ${codeInline("format_name()")} doesn&apos;t return anything.`));    

            elem.appendChild(createP(`This can be fixed by editing ${codeInline("format_name()")} to returns the formatted name instead of printing it:`));    

            elem.appendChild(miniIDE([`def format_name(name):`, `\treturn name.capitalize()`, '', 'def greeting(name):', '\tprint("Hello", name)', '', 'name = input("What\'s your name? ")', 'formatted = format_name(name)', 'greeting(formatted)']));    

        //}
    }

    const casePrintComparison = () => {
        elem.appendChild(createH2("How to fix this?"));
        elem.appendChild(createP(`Try removing the ${codeInline("print()")} function from the comparison. For example, instead of:`));
        elem.appendChild(createCodeBlock(['name == print("Test")']));

        elem.appendChild(createP("...try:"));

        elem.appendChild(createCodeBlock(['name == "Test"']));

        elem.appendChild(createP("If you want to print the result of the comparison, try something like this:"));

        elem.appendChild(createCodeBlock(['print(name == "Test")']));

    }

    const casePrintCalculation = () => {
        elem.appendChild(createH2("How to fix this?"));
        elem.appendChild(createP(`Try removing the ${codeInline("print()")} function and just using the value currently passed to ${codeInline("print()")}. For example, instead of:`));
        elem.appendChild(createCodeBlock(['"Hello " + print(name)']));  

        elem.appendChild(createP("...try:"));
        elem.appendChild(createCodeBlock(['"Hello " + name']));
        elem.appendChild(createP("If you want to print the result of the operation, try something like this:"));

        elem.appendChild(createCodeBlock(['print("Hello " + name)']));

    }

    const casePrintReturn = () => {
        elem.appendChild(createH2("How to fix this?"));
        elem.appendChild(createP(`If your function should <em>return</em> a value that can be used outside of the function then 
            you can remove the ${codeInline("print()")} and directly return the value currently passed to ${codeInline("print()")}. If you 
            still want to print the returned value, you can call your function and pass the result to ${codeInline("print()")} elsewhere in your code.`));
        elem.appendChild(createP(`If your function just needs to print a message and does not need to return a value, then you can remove ${codeInline("return")}.`));
        elem.appendChild(createH2("More detail"));
        elem.appendChild(createP(`A function that returns ${codeInline("print()")} will always return <code>None</code>, which can cause problems for the code that 
            calls the function. To see why, run the code below.`));

        elem.appendChild(miniIDE(['def check_password_length(pwd):', '\tif len(pwd) < 8:', '\t\treturn print("invalid")', '\telse:', '\t\treturn print("valid")', '', 'result = check_password_length("123")','print("Your password choice is", result)']));    

        elem.appendChild(createP(`This code prints two lines to the terminal. The first line is the message printed by one of the function&apos;s return statements and 
                the second line says &quot;Your password choice is None&quot;. This happens because the function always returns ${codeInline("print()")}, which has no value, so the 
                value assigned to ${codeInline("result")} on line 7 will be ${codeInline("None")} no matter what is passed to ${codeInline("check_password_length()")}.`));    

        elem.appendChild(createP(`This issue can be fixed by making sure the function always returns a value, rather than ${codeInline("None")}. To do this, remove ${codeInline("print()")} from the return statements and return a string instead:`));

        elem.appendChild(miniIDE(['def check_password_length(pwd):', '\tif len(pwd) < 8:', '\t\treturn "invalid"', '\telse:', '\t\treturn "valid"', '', 'result = check_password_length("123")','print("Your password choice is", result)']));   

    }

    const casePrinted = () => {

        elem.appendChild(createH2("How to fix this?"));
        elem.appendChild(createP(`Call the function by itself, not from inside ${codeInline("print()")}.`));

        elem.appendChild(createP(`Here is an example of code with a similar issue:`));

        elem.appendChild(miniIDE(['# Incorrect', '', `def greeting(name):`, `\tprint("Hello", name)`, '', 'print(greeting("Elmo"))']));

        elem.appendChild(createP(`Run the code. Notice that the output shows &quot;Hello Elmo&quot;, which is printed by the ${codeInline("greeting()")} function. However, it also prints &quot;None&quot; on the next 
            line. ${codeInline("greeting()")} doesn&apos;t return anything so the ${codeInline("print()")} on line 6 
            is ${codeInline("None")}.`));

        elem.appendChild(createH3("Option 1"));

        elem.appendChild(createP(`Fix the problem by removing the extra ${codeInline("print()")} on line 6:`));

        elem.appendChild(miniIDE(['# Correct', '', `def greeting(name):`, `\tprint("Hello", name)`, '', 'greeting("Elmo")']));

        elem.appendChild(createH3("Option 2"));

        elem.appendChild(createP(`Another option is to modify ${codeInline("greeting()")} so that it returns a value instead of printing. This would make the function more flexible and easier 
            to reuse:`));

        elem.appendChild(miniIDE(['# Correct', '', `def greeting(name):`, `\treturn "Hello " + name`, '', 'print(greeting("Elmo"))']));

    }
    //#endregion

    if (isPrint) {
        switch (usageForm) {
            case usage.assignment: 
                casePrintAssigned();
                break;
            case usage.functionArgument: 
                casePrintPassed();
                break;
            case usage.comparison:
                casePrintComparison();
                break;
            case usage.calculation:
                casePrintCalculation();
                break;
            case usage.return: 
                casePrintReturn();
                break;
        }
    } else {
        switch (usageForm) {
            case usage.assignment:
                caseNotPrintAssigned();
                break;
            case usage.comparison:
                caseNotPrintComparison();
                break;
            case usage.print:
                casePrinted();
                break;
            case usage.functionArgument:
                caseNotPrintPassed();
                break;
            case usage.return:
                break;
        }
    }
}