const screen = document.getElementById('screen');

function appendValue(value) {
    screen.value += value;
}

function clearScreen() {
    screen.value = '';
}

function backspace() {
    screen.value = screen.value.slice(0, -1);
}

function calculate() {
    try {
        let result = eval(screen.value);
        
        if (result % 1 !== 0) {
            result = parseFloat(result.toFixed(4));
        }
        
        screen.value = result;
    } catch (error) {
        screen.value = 'Error';
    }
}

document.addEventListener('keydown', function(event) {
    const key = event.key;

    if ((key >= '0' && key <= '9') || ['+', '-', '*', '/', '.'].includes(key)) {
        appendValue(key);
    }
    else if (key === 'Enter') {
        event.preventDefault();
        calculate();
    }
    else if (key === 'Backspace') {
        backspace();
    }
    else if (key === 'Escape') {
        clearScreen();
    }
});