let display = document.getElementById("display");
let body = document.body;
let memory = 0;

function appendValue(val) {
    display.value += val;
}

function appendFunc(func) {
    display.value += func;
}

function appendPower() {
    display.value += "**";
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function toggleTheme() {
    body.classList.toggle("dark");
}

/* Memory Functions */
function memoryClear() {
    memory = 0;
}

function memoryRecall() {
    display.value += memory;
}

function memoryAdd() {
    memory += Number(display.value || 0);
}

function memorySub() {
    memory -= Number(display.value || 0);
}

/* Keyboard Support */
document.addEventListener("keydown", e => {
    if ("0123456789+-*/().".includes(e.key)) appendValue(e.key);
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") deleteLast();
});
