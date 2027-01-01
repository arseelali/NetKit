const version = "v0.1";
const versionLabel = document.getElementById("version-number");

versionLabel.innerText = version;

const commands = {
    echo(args) {
        return args.join(" ");
    },

    clear() {
        output.replaceChildren();
    },

    help() {
        return `Available commands: 
    echo              - Print text to the terminal
    clear             - Clear terminal output (you can also press Ctrl + L)
    help              - Display this message

    Check us out on <a href="https://github.com/arseelali/NetKit/" target="_blank">GitHub</a> | &copy; 2027 - Arseel Ali & Contributors | MIT License 
    `;
    },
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

let pendingInput = null;

function scrollToBottom() {
    terminal.scrollTop = terminal.scrollHeight;
}

function print(text, isError = false) {
    const line = document.createElement("div");
    line.className = isError ? "terminal-line error" : "terminal-line";
    line.innerHTML = String(text);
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
        const result = await commands[name](args);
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
    if (event.key === "ArrowUp") {
        event.preventDefault();
        if (historyIndex === history.length) draft = input.value;
        if (historyIndex > 0) input.value = history[--historyIndex];
    } else if (event.key === "ArrowDown") {
        event.preventDefault();
        if (historyIndex < history.length) {
            historyIndex++;
            input.value = historyIndex === history.length ? draft : history[historyIndex];
        }
    } else if (event.key === "Tab" && !event.shiftKey && /^\S+$/.test(input.value)) {
        const matches = Object.keys(commands).filter(name => name.startsWith(input.value));
        if (matches.length === 1 && matches[0] !== input.value) {
            event.preventDefault();
            input.value = matches[0] + " ";
        }
    } else if (event.ctrlKey && event.key.toLowerCase() === "l") {
        event.preventDefault();
        commands.clear();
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
