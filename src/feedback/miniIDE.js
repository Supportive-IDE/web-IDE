import { EditorState, Compartment } from "@codemirror/state";
import { keymap } from "@codemirror/view";
import { basicSetup, EditorView } from "codemirror";
import { defaultKeymap, indentWithTab } from "@codemirror/commands";
import { python } from "@codemirror/lang-python";
import { lintGutter } from "@codemirror/lint";
import { lightTheme, darkTheme } from "../themes";
import { MSG_TYPE, STATUS } from "../utils";
import Worker from "../pyodideWorker?worker";


export const miniIDE = (startingCode = 'print("Hello, World!")') => {
    const theme = new Compartment;

    // Web worker
    let worker = null;
    const encoder = new TextEncoder();
    let sharedBuffer = null;
    let signalArray = null;
    let dataArray = null;

    const createView = (div) => {
        const extensions = [basicSetup, python(), keymap.of([defaultKeymap, indentWithTab]),
                            lintGutter(),
                            theme.of(window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? darkTheme : lightTheme)
                        ];
        return new EditorView({
            state: EditorState.create({
                doc: typeof startingCode === "string" ? startingCode : startingCode.join("\n"),
                extensions
            }),
            parent: div
        })
    }

    const newElem = document.createElement("div");
    newElem.className = "miniIDE";
    // Editor
    const editorDiv = document.createElement("div");
    editorDiv.className = "codeEditor";
    const view = createView(editorDiv);
    
    // Controls
    const buttons = document.createElement("div");
    buttons.className = "buttons";
    // TODO: Generate button ids? Or just add listeners using selectors
    editorDiv.appendChild(buttons);
    const runBtn = document.createElement("button");
    runBtn.title = "run code";
    runBtn.className = "mini-run";
    runBtn.innerHTML = `<span class="visually-hidden">Run</span><span class="mini-run-icon"></span>`
    buttons.appendChild(runBtn);
    newElem.appendChild(editorDiv);
    // Output
    const outputDiv = document.createElement("div");
    outputDiv.className = "output";

    newElem.appendChild(outputDiv);

    /**
     * Create a new line in the output
     */
    const prepOutputLine = () => {
        const newLine = document.createElement("p");
        newLine.innerHTML = "% ";
        outputDiv.appendChild(newLine);
    }

    /**
     * Adds output to the "terminal"
     * @param {string} text The message to add to the terminal
     */
    const addOutput = text => {
        if (outputDiv.children.length === 0) {
            prepOutputLine();
        }
        if (text !== "\n") {
            outputDiv.lastElementChild.innerHTML += text;
        }
        if (text.endsWith("\n")) {
            prepOutputLine();
        }
    }

    /**
     * Handles the terminal UI when an input() prompt is running
     */
    const prepareInput = () => {
        const userIn = document.createElement("p");
        const input = document.createElement("input");
        input.setAttribute("id", "userIn");
        input.setAttribute("type", "text");
        input.addEventListener("keydown", processInput);

        const label = document.createElement("label");
        label.setAttribute("for", "userIn");
        label.innerText = "% ";

        userIn.appendChild(label);
        userIn.appendChild(input);
        outputDiv.appendChild(userIn);
        input.focus();
    }

    /**
     * Processes user input. Written with help from Gemini.
     * @param {Event} event Keyboard event on a user input field
     */
    const processInput = (event) => {
        if (event.key === "Enter") {
            event.target.remove();
            addOutput(event.target.value + "\n")

            // Encode text (+ newline for Python's readline) into the shared buffer
            const encoded = encoder.encode(event.target.value);
            const byteLength = Math.min(encoded.length, dataArray.length);
            dataArray.set(encoded.subarray(0, byteLength));

            // Store byte length, flip lock state to 1, and wake the worker
            Atomics.store(signalArray, 1, byteLength);
            Atomics.store(signalArray, 0, 1);
            Atomics.notify(signalArray, 0, 1);
        }

    }



    /**
     * Starts the pyodide web worker. Written with help from Gemini.
     */
    const spawnWorker = () => {
        // Terminate any running worker
        if (worker) {
            worker.terminate();
        }

        // Allocated 4096 bytes: 8 bytes header + 4088 bytes text buffer
        sharedBuffer = new SharedArrayBuffer(4096);
        signalArray = new Int32Array(sharedBuffer, 0, 2);
        dataArray = new Uint8Array(sharedBuffer, 8);

        worker = new Worker();
        worker.postMessage({ type: MSG_TYPE.INIT, sharedBuffer });

        worker.onmessage = event => {
            const { type, text, status } = event.data;

            switch (type) {
                case MSG_TYPE.STDOUT:
                    addOutput(text);// UPDATE ALL OF THESE
                    break;
                case MSG_TYPE.STDERR:
                    addOutput(`[Error] ${text}\n`);
                    break;
                case MSG_TYPE.INPUT_REQ:
                    prepareInput();
                    break;
                case MSG_TYPE.STATUS:
                    if (status === STATUS.LOADING) {
                        runBtn.disabled = true;
                        console.log("Loading...\n");
                    } else if (status === STATUS.READY) {
                        runBtn.disabled = false;
                        console.log("Ready!\n");
                    } else if (status === STATUS.RUNNING) {
                        runBtn.disabled = true;
                    }
                    break;
                default:
                    console.log("Unknown message type from pyodide:", type);
                    break;
            }
        }

        worker.onerror = (err) => {
            console.log(err)
            runBtn.disabled = false;
        }
    }

    // Start the web worker
    spawnWorker();

    runBtn.addEventListener("click", () => {
        if (!worker) {
            addOutput(`[Error] Python runtime not ready!\n`);
            return;
        }
        const code = view.state.doc.toString();
        worker.postMessage({ type: MSG_TYPE.RUN, code });
    })

    return newElem;
}