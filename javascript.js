let display = document.getElementById("display");
let currentinput = "";

function appendNumber(value) {
    currentinput += value;
    display.textContent = currentinput;
}

function appendoperator(operator) {
    if (currentinput === "" && operator !== ".") {
        return;
    }

    currentinput += operator;
    display.textContent = currentinput;
}

function clearDisplay() {
    currentinput = "";
    display.textContent = "";
}

function calculate() {
    try {
        let result = eval(currentinput);

        if (!Number.isInteger(result)) {
            result = result.toFixed(2);
        }

        currentinput = result.toString();
        display.textContent = currentinput;

    } catch (error) {
        display.textContent = "Erro";
        currentinput = "";
    }
}