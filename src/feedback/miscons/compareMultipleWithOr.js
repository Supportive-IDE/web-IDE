import { codeBlock, codeInline } from "../codeDisplay";
import { miniIDE } from "../miniIDE";
import { BOOL, findAndConvertUrlParam, LINE_NUMBER, UNDEFINED, NONE, UNKNOWN, NA, NOT_PARSED, INVALID, createP, createH2, createUl } from "../utils";


const isEqualityCheck = text => text.indexOf("==") > 0 || (text.indexOf("is") > 0 && text.indexOf("is not") === -1);
const isInequalityCheck = text => text.indexOf("1=") > 0 || text.indexOf("is not") > 0;
const isLeftToRight = (text, operators) => {
    for (const op of operators) {
        const opIndex = text.indexOf(op);
        if (opIndex > -1 && opIndex < text.indexOf(" or ")) {
            return true;
        }
    }
    return false;
}
/**
 * Helper function to determine if a letter is a vowel. Used by explainType to 
 * decide the article to use in front of the type (i.e. a or an)
 * @param {string} letter 
 * @returns {boolean}
 */
const isAVowel = letter => ["a", "e", "i", "o", "u"].some(l => l === letter);

/**
 * Forms text to explain the data type of an entity
 * @param {string} typeString 
 * @returns {string}
 */
const explainType = typeString => {
    switch (typeString) {
        case NONE:
        case UNDEFINED:
            return "has no value";
        case UNKNOWN:
        case NA:
        case NOT_PARSED:
        case INVALID:
            return "may not be boolean";
        default:
            return isAVowel(typeString.charAt(0)) ? `is an ${typeString}` : `is a ${typeString}`;
    }
};

export const compareMultipleWithOr = misconInfo => {
    // setup
    const lineNumber = misconInfo.has(LINE_NUMBER) ? Number(misconInfo.get(LINE_NUMBER)) : -1;
    const booleanExpressionText = findAndConvertUrlParam(misconInfo, "booleanExpressionText");
    const parentText = findAndConvertUrlParam(misconInfo, "parentText");
    const parentEntity = findAndConvertUrlParam(misconInfo, "parentEntity");
    const otherTexts = misconInfo.getAll("otherText");
    const otherEntities = misconInfo.getAll("otherEntity");
    const otherTypes = misconInfo.getAll("otherType");
    const operators = misconInfo.getAll("operator");
    const comparisonTexts = misconInfo.getAll("comparisonText");
    const comparisonBaseList = [];
    const valueList = [];

    for (const comp of comparisonTexts) {
        const parts = comp.split(" ");
        if (parts.length < 3) {
            console.log("Expected at least three parts to a comparison and got", parts.length, ":", comp);
        } else {
            comparisonBaseList.push(parts[0]);
            valueList.push(parts[parts.length - 1]);
        }

        for (const val of otherTexts) {
            valueList.push(val);
        }
    }

    // Choose heading
    const heading = document.createElement("h1");
    if (comparisonTexts.length === 1) {
        let explainComp = "";
        if (isEqualityCheck(comparisonTexts[0])) {
            explainComp = " is equal to ";
        }
        else if (isInequalityCheck(comparisonTexts[0])) {
            explainComp = " is not equal to ";
        }
        if (explainComp.length > 0) {

            if (isLeftToRight(booleanExpressionText, explainComp == " is equal to " ? ["==", " is "] : ["!=", " is not "])) {
                heading.innerHTML = `Do you want to check if ${codeInline(comparisonBaseList[0])}${explainComp}${
                    valueList.map((t, i) => {
                        if (i < valueList.length - 1) {
                            return `${codeInline(t)}${valueList.length > 1 ? ', ': ''}`;
                        } else {
                            return `${valueList.length > 1 ? ' or ': ''}${codeInline(t)}`;
                        }
                    }).join("")
                }?`
            } else {
                heading.innerHTML = `Do you want to check if something${explainComp}multiple values?`;
            }
        }
    } else if (comparisonTexts.length > 1) {
        let explainComp = "";
        if (comparisonTexts.every(val => isEqualityCheck(val))) {
            explainComp = " are equal to ";
        } else if (comparisonTexts.every(val => isInequalityCheck(val))) {
            explainComp = " are not equal to ";
        }
        if (explainComp.length > 0) {
            heading.innerHTML = `Do you want to check if some values${explainComp}multiple other values?`;
        }
    } else {
        heading.innerHTML = "Do you want to compare something to multiple values?";
    }


    // Create render
    const newElem = document.createElement("div");
    newElem.classList.add("guidance");
    newElem.appendChild(heading);
    newElem.innerHTML += `
        <p>If so, you will need to use different syntax.</p>
        <p>Repeat the comparison for each value you want to check. For example, this is wrong:</p>
        ${codeBlock(["# This statement will be True no matter the value of x", "x == 5 or 6"])}
        <p>...this is right:</p>
        ${codeBlock(["# This statement will be True or False, depending on the value of x","x == 5 or x == 6"])}
        <hr />
        ${
            otherEntities.some(t => t.indexOf("Literal") >= 0) ?
                `<h2>Why is ${codeInline(booleanExpressionText)} always ${codeInline("True")}?</h2>`
                : `<h2>Why might ${codeInline(booleanExpressionText)} always be ${codeInline("True")}?</h2>`
        }
        <p>Python expects the expressions on either side of an ${codeInline("or")} to be <strong>boolean</strong> (${codeInline("True")} or ${codeInline("False")}).</p>
    `
    const createCustomExplanation = () => {
        const displayBooleanExpressions = [];
        const displayOtherExpressions = [];
        for (const comp of comparisonTexts) {
            displayBooleanExpressions.push(`${codeInline(comp)}`);
        }
        for (let i = 0; i < otherTypes.length; i++) {
            if (otherTypes[i] === BOOL) {
                displayBooleanExpressions.push(`${codeInline(otherTexts[i])}`);
            } else {
                displayOtherExpressions.push(`${codeInline(otherTexts[i])} ${explainType(otherTypes[i])}`);
            }
        }

        if (displayBooleanExpressions.length > 0) {
            return `
                <p>In your code, these expressions are boolean:</p>
                <ul>
                    ${displayBooleanExpressions.map((val, i) => `<li>${val}</li>`).join("")}
                </ul>
                <p>But, these expressions are not:</p>
                <ul>
                    ${displayOtherExpressions.map((val, i) => `<li>${val}</li>`).join("")}
                </ul>
            `
        } else {
            return `
                <p>In your code, these values are not boolean:</p>
                <ul>
                    ${displayOtherExpressions.map((val, i) => `<li>${val}</li>`).join("")}
                </ul>
            `
        }
    }
    newElem.innerHTML += createCustomExplanation();
    newElem.innerHTML += `
        <p>When Python expects a boolean but finds something else, it uses the value&apos;s <strong>truthiness</strong> instead. Truthiness 
        is the name given to how Python decides if a value is ${codeInline("True")} or ${codeInline("False")} when it is used where a boolean 
        is expected. <em>All</em> values in Python are either <strong>truthy</strong> or <strong>falsy</strong>.</p>
        <p><strong>Truthy</strong> values become ${codeInline("True")} when used as a boolean. <strong>Falsy</strong> values become ${codeInline("False")} when used as a boolean.</p>
        <ul>
            <li>The number 0 is <strong>falsy</strong> but all other numbers are <strong>truthy</strong>.</li>
            <li>An empty string is <strong>falsy</strong> but all other strings are <strong>truthy</strong>.</li>
            <li>Lists, sets, tuples, and dictionaries <strong>falsy</strong> if empty but <strong>truthy</strong> if they have items.</li>
            <li>${codeInline("None")}is <strong>falsy</strong>.</li>
        </ul>
        ${
            otherTexts.length > 1 ?
                `<p>If any of the values</p> ${otherTexts.map((t, i) => {
                    if (i < otherTexts.length - 1) return `${codeInline(t)}, `
                    else return `or ${codeInline(t)}`
                }).join("")} are <strong>truthy</strong>, ${codeInline(booleanExpressionText)} will be ${codeInline("True")}.</p>`
            : otherTexts.length === 1 ?
                `<p>If ${codeInline(otherTexts[0])} is <strong>truthy</strong>, ${codeInline(booleanExpressionText)} will be ${codeInline("True")}.</p>`
                :
                `<p>If any of the non-boolean values in your boolean expression are <strong>truthy</strong>, ${codeInline(booleanExpressionText)} will be ${codeInline("True")}.</p>`
        }
        <h3>Example</h3>
        <p>The if statement below will not work as expected because ${codeInline("2")} is a number, not a boolean expression:</p>
    `
    newElem.appendChild(miniIDE(['# Incorrect', ' ', 'guests = 10', '', '# incorrect', 'if guests == 1 or 2:', '    print("We have a room available for this number of guests.")', 'else:', '    print("Sorry, we can\'t fit you all in one room!")']));
    newElem.appendChild(createP(`${codeInline("2")} is a truthy number so Python will always treat it as ${codeInline("True")}. This means that ${codeInline("guests == 1 or 2")} will be ${codeInline("True")} no matter what 
        the value of ${codeInline("guests")} is.`));
    newElem.appendChild(createP(`Here is the correct code. Both expressions on either side of ${codeInline("or")} are boolean:`));
    newElem.appendChild(miniIDE(['# Correct', ' ', 'guests = 10', '', '# correct', 'if guests == 1 or guests == 2:', '    print("We have a room available for this number of guests.")', 'else:', '    print("Sorry, we can\'t fit you all in one room!")']));
    newElem.appendChild(createH2("Experiment"));
    newElem.appendChild(createP(`<p>In the code below, try setting ${codeInline("test_var")} to different values to see if they are truthy or falsy. There are some ideas below the code.</p>`));
    newElem.appendChild(miniIDE(['test_var = 0', 'if test_var:', '\tprint(test_var, "is truthy")', 'else:', '\tprint(test_var, "is falsy")']));
    newElem.appendChild(createP("Some values to try:"));
    newElem.appendChild(createUl([`${codeInline("-5")}`, `${codeInline("13.2")}`, `${codeInline('""')}`,
        `${codeInline('"Hello')}`, `${codeInline("[]")}`, `${codeInline('["apples", "oranges", "pears"]')}`
    ]));

    return newElem;
}