import { deferredReturn } from "./miscons/deferredReturn";
import { assignCompares } from "./miscons/assignCompares";
import { colonAssigns } from "./miscons/colonAssigns";
import { compareMultipleWithOr } from "./miscons/compareMultipleWithOr";
import { comparisionWithBoolLiteral } from "./miscons/comparisonWithBoolLiteral";
import { conditionalIsSequence } from "./miscons/conditionalIsSequence";
import { ASSIGN_COMPARES, COLON_ASSIGNS, COMPARE_MULTIPLE_WITH_OR, COMPARISON_WITH_BOOL_LITERAL, CONDITIONAL_SEQUENCE, DEFERRED_RETURN, FOR_LOOP_VAR_IS_LOCAL, FUNCTION_CALL_NO_PARENS, ITERATION_REQUIRES_TWO_LOOPS, LOCAL_VARS_ARE_GLOBAL, LOOP_COUNTER, MAP_BOOLEAN_TO_IF, MAP_BOOLEAN_TO_TERNARY, MISCON, PARAM_ASSIGNED_IN_FUNCTION, PARENS_ONLY_IF_ARGUMENT, PRINT_RETURN, RETURN_CALL, RETURN_WAITS_FOR_LOOP, STRING_METHODS_MODIFY, TYPE_CONVERSION_MODIFIES, TYPE_SPECIFIED, UNUSED_RETURN, WHILE_SAME_AS_IF } from "./utils";
import { forLoopVarIsLocal } from "./miscons/forLoopVarIsLocal";
import { functionCallsNoParentheses } from "./miscons/functionCallsNoParentheses";
import { iterationRequiresTwoLoops } from "./miscons/iterationRequiresTwoLoops";
import { localVariablesAreGlobal } from "./miscons/localVariablesAreGlobal";
import { loopCounter } from "./miscons/loopCounter";
import { mapToBooleanWithIf } from "./miscons/mapToBooleanWithIf";
import { mapToBooleanWithTernaryOperator } from "./miscons/mapToBooleanWithTernaryOperator";
import { paramMustBeAssignedInFunction } from "./miscons/paramMustBeAssignedInFunction";
import { printSameAsReturn } from "./miscons/printSameAsReturn";
import { returnCall } from "./miscons/returnCall";
import { returnWaitsForLoop } from "./miscons/returnWaitsForLoop";
import { stringMethodsModifyTheString } from "./miscons/stringMethodsModifyTheString";
import { typeConversionModifiesArgument } from "./miscons/typeConversionModifiesArgument";
import { typeMustBeSpecified } from "./miscons/typeMustBeSpecified";
import { unusedReturn } from "./miscons/unusedReturn";
import { whileSameAsIf } from "./miscons/whileSameAsIf";

export function showFeedback(searchParams) {
    switch (searchParams.get(MISCON)) {
        case ASSIGN_COMPARES:
            return assignCompares(searchParams);
        case COLON_ASSIGNS:
            return colonAssigns(searchParams);
        case COMPARE_MULTIPLE_WITH_OR:
            return compareMultipleWithOr(searchParams);
        case COMPARISON_WITH_BOOL_LITERAL:
            return comparisionWithBoolLiteral(searchParams);
        case CONDITIONAL_SEQUENCE:
            return conditionalIsSequence(searchParams);
        case DEFERRED_RETURN:
            return deferredReturn(searchParams);
        case FOR_LOOP_VAR_IS_LOCAL:
            return forLoopVarIsLocal(searchParams);
        case FUNCTION_CALL_NO_PARENS:
        case PARENS_ONLY_IF_ARGUMENT:
            return functionCallsNoParentheses(searchParams);
        case ITERATION_REQUIRES_TWO_LOOPS:
            return iterationRequiresTwoLoops(searchParams);
        case LOCAL_VARS_ARE_GLOBAL:
            return localVariablesAreGlobal(searchParams);
        case LOOP_COUNTER:
            return loopCounter(searchParams);
        case MAP_BOOLEAN_TO_IF:
            return mapToBooleanWithIf(searchParams);
        case MAP_BOOLEAN_TO_TERNARY:
            return mapToBooleanWithTernaryOperator(searchParams);
        case PARAM_ASSIGNED_IN_FUNCTION:
            return paramMustBeAssignedInFunction(searchParams);
        case PRINT_RETURN:
            return printSameAsReturn(searchParams);
        case RETURN_CALL:
            return returnCall(searchParams);
        case RETURN_WAITS_FOR_LOOP:
            return returnWaitsForLoop(searchParams);
        case STRING_METHODS_MODIFY:
            return stringMethodsModifyTheString(searchParams);
        case TYPE_CONVERSION_MODIFIES:
            return typeConversionModifiesArgument(searchParams);
        case TYPE_SPECIFIED:
            return typeMustBeSpecified(searchParams);
        case UNUSED_RETURN:
            return unusedReturn(searchParams);
        case WHILE_SAME_AS_IF:
            return whileSameAsIf(searchParams);
        default:
            console.log(searchParams.get(MISCON), "not ready yet");
            const gen = document.createElement("div");
            gen.classList.add("guidance");
            gen.innerHTML = `<h1>${searchParams.get(MISCON)}</h1>`
            return gen;
    }

}