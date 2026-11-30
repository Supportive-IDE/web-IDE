import { assignCompares } from "./miscons/assignCompares";
import { colonAssigns } from "./miscons/colonAssigns";
import { compareMultipleWithOr } from "./miscons/compareMultipleWithOr";
import { ASSIGN_COMPARES, COLON_ASSIGNS, COMPARE_MULTIPLE_WITH_OR, MISCON } from "./utils";

export function showFeedback(searchParams) {
    switch (searchParams.get(MISCON)) {
        case ASSIGN_COMPARES:
            return assignCompares(searchParams);
        case COLON_ASSIGNS:
            return colonAssigns(searchParams);
        case COMPARE_MULTIPLE_WITH_OR:
            return compareMultipleWithOr(searchParams);
        default:
            console.log(searchParams.get(MISCON), "not ready yet");
            const gen = document.createElement("div");
            gen.classList.add("guidance");
            gen.innerHTML = `<h1>${searchParams.get(MISCON)}</h1>`
            return gen;
    }

}