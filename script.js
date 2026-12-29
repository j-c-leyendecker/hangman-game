const WORDS = [
  "javascript",
  "hangman",
  "programming",
  "developer",
  "keyboard",
  "browser",
  "function",
  "variable",
  "object",
  "array",
  "string",
  "number",
  "boolean",
  "console",
  "document",
  "window",
  "element",
  "style",
  "script",
  "html",
  "css",
  "github",
  "repository",
  "commit",
  "branch",
  "merge",
  "debug",
  "error",
  "loop",
  "condition",
  "async",
  "await",
  "promise",
  "fetch",
  "json",
  "api",
  "server",
  "client",
  "router",
  "state",
  "props",
  "component",
  "render",
  "event",
  "listener",
  "callback",
  "scope",
  "closure",
  "this",
  "class",
  "extends",
  "super",
  "new",
  "delete",
  "typeof",
  "instanceof",
  "null",
  "undefined",
  "symbol",
  "map",
  "set",
  "weakmap",
  "weakset",
  "iterator",
  "generator",
  "yield",
  "regexp",
  "math",
  "date",
  "error",
  "syntax",
  "reference",
  "type",
  "range",
  "eval",
  "intl",
  "proxy",
  "reflect",
  "promise",
  "symbol",
  "bigint",
  "atob",
  "btoa",
  "encode",
  "decode",
  "parse",
  "stringify",
  "isnan",
  "isfinite",
  "parseint",
  "parsefloat",
  "escape",
  "unescape",
  "localstorage",
  "sessionstorage",
  "cookie",
  "cache",
  "header",
  "footer",
  "nav",
  "main",
  "section",
  "article",
  "aside",
  "figure",
  "figcaption",
  "details",
  "summary",
  "dialog",
  "template",
  "slot",
  "shadow",
  "slot",
  "canvas",
  "svg",
  "video",
  "audio",
  "source",
  "track",
  "embed",
  "object",
  "param",
  "picture",
  "map",
  "area",
  "audio",
  "video",
  "text",
  "password",
  "email",
  "search",
  "tel",
  "url",
  "date",
  "time",
  "datetime",
  "month",
  "week",
  "color",
  "range",
  "file",
  "image",
  "button",
  "submit",
  "reset",
  "checkbox",
  "radio",
  "range",
  "select",
  "option",
  "datalist",
  "output",
  "progress",
  "meter",
  "fieldset",
  "legend",
  "label",
  "input",
  "textarea",
  "form",
  "button",
  "anchor",
  "link",
  "meta",
  "base",
  "title",
  "style",
  "script",
  "noscript",
  "template",
  "canvas",
  "audio",
  "video",
  "source",
  "track",
  "embed",
  "object",
  "param",
  "picture",
  "map",
  "area",
  "svg",
  "math",
  "details",
  "summary",
  "dialog",
  "slot",
  "shadow",
  "host",
  "slot",
  "part",
  "slot",
  "shadow",
  "root",
  "tree",
  "node",
  "element",
  "attribute",
  "property",
  "method",
  "event",
  "listener",
  "handler",
  "target",
  "current",
  "bubbling",
  "capturing",
  "propagation",
  "default",
  "prevent",
  "stop",
  "immediate",
  "phase",
  "dispatch",
  "custom",
  "event",
  "mouse",
  "keyboard",
  "touch",
  "pointer",
  "wheel",
  "scroll",
  "resize",
  "load",
  "unload",
  "error",
  "abort",
  "select",
  "change",
  "submit",
  "reset",
  "focus",
  "blur",
  "focusin",
  "focusout",
  "input",
  "invalid",
  "reset",
  "search",
  "toggle",
  "click",
  "dblclick",
  "mousedown",
  "mouseup",
  "mousemove",
  "mouseover",
  "mouseout",
  "mouseenter",
  "mouseleave",
  "contextmenu",
  "drag",
  "drop",
  "dragstart",
  "dragend",
  "dragover",
  "dragenter",
  "dragleave",
  "drop",
  "keydown",
  "keyup",
  "keypress",
  "beforeinput",
  "input",
  "compositionstart",
  "compositionupdate",
  "compositionend",
  "touchstart",
  "touchmove",
  "touchend",
  "touchcancel",
  "pointerdown",
  "pointerup",
  "pointermove",
  "pointerover",
  "pointerout",
  "pointerenter",
  "pointerleave",
  "pointercancel",
  "gotpointercapture",
  "lostpointercapture",
  "wheel",
  "scroll",
  "resize",
  "load",
  "unload",
  "beforeunload",
  "hashchange",
  "popstate",
  "pageshow",
  "pagehide",
  "online",
  "offline",
  "storage",
  "message",
  "messageerror",
  "rejectionhandled",
  "unhandledrejection",
  "animationstart",
  "animationend",
  "animationiteration",
  "transitionstart",
  "transitionend",
  "transitionrun",
  "transitioncancel",
  "dragstart",
  "drag",
  "dragend",
  "dragover",
  "dragenter",
  "dragleave",
  "drop",
  "copy",
  "cut",
  "paste",
  "beforecopy",
  "beforecut",
  "beforepaste",
  "search",
  "select",
  "selectstart",
  "selectionchange",
  "change",
  "input",
  "beforeinput",
  "invalid",
  "reset",
  "submit",
  "focus",
  "blur",
  "focusin",
  "focusout",
  "focusvisible",
  "focuswithin",
  "click",
  "dblclick",
  "mousedown",
  "mouseup",
  "mousemove",
  "mouseover",
  "mouseout",
  "mouseenter",
  "mouseleave",
  "contextmenu",
  "wheel",
  "scroll",
  "resize",
  "load",
  "unload",
  "beforeunload",
  "hashchange",
  "popstate",
  "pageshow",
  "pagehide",
  "online",
  "offline",
  "storage",
  "message",
  "messageerror",
  "rejectionhandled",
  "unhandledrejection",
  "animationstart",
  "animationend",
  "animationiteration",
  "transitionstart",
  "transitionend",
  "transitionrun",
  "transitioncancel"
];

const MAX_WRONG = 6;
const PARTS = [
  "part-head",
  "part-body",
  "part-left-arm",
  "part-right-arm",
  "part-left-leg",
  "part-right-leg"
];

let selectedWord = "";
let guessedLetters = new Set();
let wrongLetters = [];
let remainingGuesses = MAX_WRONG;
let gameOver = false;

const wordDisplayEl = document.getElementById("word-display");
const wrongLettersListEl = document.getElementById("wrong-letters-list");
const remainingGuessesEl = document.getElementById("remaining-guesses");
const messageEl = document.getElementById("message");
const keyboardEl = document.getElementById("keyboard");
const newGameBtn = document.getElementById("new-game-btn");

function getRandomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)].toUpperCase();
}

function initGame() {
  selectedWord = getRandomWord();
  guessedLetters = new Set();
  wrongLetters = [];
  remainingGuesses = MAX_WRONG;
  gameOver = false;

  messageEl.textContent = "Guess the word before the hangman is complete!";
  messageEl.className = "";
  remainingGuessesEl.textContent = `Guesses left: ${remainingGuesses}`;
  wrongLettersListEl.textContent = "";

  PARTS.forEach((partId) => {
    const part = document.getElementById(partId);
    if (part) part.setAttribute("visibility", "hidden");
  });

  renderWord();
  renderKeyboard();
}

function renderWord() {
  wordDisplayEl.innerHTML = "";
  for (const letter of selectedWord) {
    const letterEl = document.createElement("div");
    letterEl.className = "letter";
    letterEl.textContent = letter;
    if (guessedLetters.has(letter)) {
      letterEl.classList.add("revealed");
    } else {
      letterEl.classList.add("hidden");
    }
    wordDisplayEl.appendChild(letterEl);
  }
}

function renderKeyboard() {
  keyboardEl.innerHTML = "";
  for (let i = 0; i < 26; i++) {
    const letter = String.fromCharCode(65 + i);
    const btn = document.createElement("button");
    btn.className = "key-btn";
    btn.textContent = letter;
    btn.dataset.letter = letter;
    if (guessedLetters.has(letter) || gameOver) {
      btn.disabled = true;
    }
    btn.addEventListener("click", () => handleGuess(letter));
    keyboardEl.appendChild(btn);
  }
}

function disableKey(letter) {
  const btn = keyboardEl.querySelector(`[data-letter="${letter}"]`);
  if (btn) btn.disabled = true;
}

function handleGuess(letter) {
  if (gameOver || guessedLetters.has(letter)) return;

  guessedLetters.add(letter);
  disableKey(letter);

  if (selectedWord.includes(letter)) {
    renderWord();
    if (checkWin()) {
      endGame(true);
    }
  } else {
    wrongLetters.push(letter);
    wrongLettersListEl.textContent = wrongLetters.join(", ");
    remainingGuesses--;
    remainingGuessesEl.textContent = `Guesses left: ${remainingGuesses}`;

    const wrongIndex = wrongLetters.length - 1;
    const partId = PARTS[wrongIndex];
    const part = document.getElementById(partId);
    if (part) part.setAttribute("visibility", "visible");

    if (checkLose()) {
      endGame(false);
    }
  }
}

function checkWin() {
  return [...selectedWord].every((letter) => guessedLetters.has(letter));
}

function checkLose() {
  return wrongLetters.length >= MAX_WRONG;
}

function endGame(won) {
  gameOver = true;
  if (won) {
    messageEl.textContent = `You win! The word was "${selectedWord}".`;
    messageEl.className = "message-win";
  } else {
    messageEl.textContent = `Game over! The word was "${selectedWord}".`;
    messageEl.className = "message-lose";
  }
  renderKeyboard();
}

newGameBtn.addEventListener("click", initGame);

window.addEventListener("keydown", (event) => {
  if (gameOver) return;
  const key = event.key.toUpperCase();
  if (/^[A-Z]$/.test(key)) {
    handleGuess(key);
  }
});

initGame();
