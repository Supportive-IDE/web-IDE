import { miniIDE } from "./miniIDE"
import { assignCompares } from "./miscons/assignCompares";
import { ASSIGN_COMPARES, MISCON } from "./utils";

export function showFeedback(searchParams) {
    switch (searchParams.get(MISCON)) {
        case ASSIGN_COMPARES:
            return assignCompares(searchParams);
        default:
            console.log(searchParams.get(MISCON), "not ready yet");
            const gen = document.createElement("div");
            gen.classList.add("guidance");
            gen.innerHTML = `<h1>${searchParams.get(MISCON)}</h1>`
            return gen;
    }

    // const newElement = document.createElement("div");
    // newElement.id = 'test-editor';
    // MiniIDE(newElement);
    // return newElement;
}