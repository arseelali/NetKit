import { generalCommands } from "./cli-commands/general.js";
import { networkCommands } from "./cli-commands/network.js";

const version = "v0.1";
const versionLabel = document.getElementById("version-number");

versionLabel.innerText = version;

const commands = {
    ...generalCommands,
    ...networkCommands,
};

const terminalWindow = document.getElementById("terminal-window");
const terminal = document.getElementById("terminal");
const output = document.getElementById("output");
const form = document.getElementById("command-form");
const input = document.getElementById("command");
const prompt = document.getElementById("prompt");

const history = [];
let historyIndex = 0;
let draft = "";
let lastTabInput = null;
let pendingInput = null;

function scrollToBottom() {
    terminal.scrollTop = terminal.scrollHeight;
}

function print(text, isError = false) {
    const line = document.createElement("div");
    line.className = isError ? "terminal-line error" : "terminal-line";
    line.textContent = String(text);
    output.appendChild(line);
    scrollToBottom();
}

function ask(question) {
    const previousPrompt = prompt.textContent;
    prompt.textContent = question;

    return new Promise((resolve) => {
        pendingInput = { resolve, previousPrompt };
        focusInput();
    });
}

function focusInput() {
    if (!terminal.hidden && !terminalWindow.hidden) {
        input.focus({ preventScroll: true });
        scrollToBottom();
    }
}

async function executeCommand(value) {
    const command = value.trim();
    
    print(prompt.textContent + (command ? " " + command : ""));

    if (!command) return;

    history.push(command);
    historyIndex = history.length;
    draft = "";

    const [name, ...args] = command.split(/\s+/);

    if (!Object.hasOwn(commands, name)) {
        print("Command not found: " + name, true);
        return;
    }

    try {
        const result = await commands[name](args, {
            print, 
            ask, 
            output, 
            version, 
        });
        if (result !== undefined) print(result);
    } catch (error) {
        print(error.message ?? String(error), true);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const value = input.value;
    input.value = "";
    
    if (pendingInput !== null) {
        const { resolve, previousPrompt } = pendingInput;
        pendingInput = null;

        print(prompt.textContent + " " + value);
        prompt.textContent = previousPrompt;
        
        resolve(value);
    } else {
        executeCommand(value);
    }

    focusInput();
});

input.addEventListener("keydown", (event) => {
    if (event.key !== "Tab") {
        lastTabInput = null;
    }
    if (event.key === "ArrowUp" && pendingInput === null) {
        event.preventDefault();
        if (historyIndex === history.length) draft = input.value;
        if (historyIndex > 0) input.value = history[--historyIndex];
    } else if (event.key === "ArrowDown" && pendingInput === null) {
        event.preventDefault();
        if (historyIndex < history.length) {
            historyIndex++;
            input.value = historyIndex === history.length ? draft : history[historyIndex];
        }
    } else if (event.key === "Tab" && !event.shiftKey && pendingInput === null && /^\S+$/.test(input.value)) {
        event.preventDefault();

        const matches = Object.keys(commands).filter(name => name.startsWith(input.value)).sort();

        if (matches.length === 1) {
            input.value = matches[0] + " ";
            lastTabInput = null;
        } else if (matches.length > 1) {
            if (lastTabInput === input.value) {
                print(prompt.textContent + " " + input.value);
                print(matches.join("    "));

                lastTabInput = null;
                focusInput();
            } else {
                lastTabInput = input.value;
            }
        } else {
            lastTabInput = null;
        }
    } else if (event.ctrlKey && event.key.toLowerCase() === "l") {
        event.preventDefault();
        commands.clear([], { output });
        focusInput();
    }
});

terminal.addEventListener("click", (event) => {
    if (event.target === terminal || event.target === output || event.target === form) {
        if (!window.getSelection()?.toString()) focusInput();
    }
});

const closeButton = document.getElementById("close-window");
const minimizeButton = document.getElementById("minimize-window");
const expandButton = document.getElementById("expand-window");
const reopenButton = document.getElementById("reopen-window");

function setMinimized(minimized) {
    terminal.hidden = minimized;
    terminalWindow.classList.toggle("is-minimized", minimized);
    minimizeButton.setAttribute("aria-expanded", String(!minimized));
    minimizeButton.setAttribute("aria-label", minimized ? "Restore window" : "Minimize window");
    minimizeButton.title = minimized ? "Restore window" : "Minimize window";
    if (!minimized) focusInput();
}

closeButton.addEventListener("click", () => {
    terminalWindow.hidden = true;
    reopenButton.hidden = false;
    reopenButton.focus();
});

reopenButton.addEventListener("click", () => {
    terminalWindow.hidden = false;
    reopenButton.hidden = true;
    setMinimized(false);
});

minimizeButton.addEventListener("click", () => {
    setMinimized(!terminal.hidden)
});

expandButton.addEventListener("click", () => {
    const expanded = terminalWindow.classList.toggle("is-expanded");
    expandButton.setAttribute("aria-pressed", String(expanded));
    expandButton.setAttribute("aria-label", expanded ? "Restore window size" : "Expand window");
    expandButton.title = expanded ? "Restore window size" : "Expand window";
    setMinimized(false);
});

if (window.matchMedia("(pointer: fine)").matches) focusInput();
