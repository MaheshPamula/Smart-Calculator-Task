
let display = document.getElementById("display");


let calculator = document.querySelector(".calculator");




let openBracket = true;


function addValue(value) {
    display.value += value;
}

function addBracket() {
    if (openBracket) {
        display.value += "(";
        openBracket = false;
    } else {
        display.value += ")";
        openBracket = true;
    }
}

function clearAll() {
    display.value = "";
    openBracket = true;
}

function deleteOne() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let exp = display.value.replace(/%/g, "/100");
        display.value = eval(exp);
    } catch {
        display.value = "Error";
    }
}