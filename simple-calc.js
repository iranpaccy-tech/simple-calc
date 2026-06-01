const buttons = document.querySelectorAll('.btn');
const screen = document.querySelector('.screen span');

let expression = "";

buttons.forEach(button => {
    button.addEventListener('click', () => {

        let value = button.textContent.trim();
        if (value === '×') value = '*';
        if (value === '÷') value = '/';
        if (value === '−') value = '-';

        if (value === 'C') {
            expression = "";
            screen.textContent = "0";
        }
        else if (value === '=') {
            if (expression !== "") {
                screen.textContent = eval(expression);
                expression = screen.textContent;
            }
        }

        else {
            expression += value;
            screen.textContent = expression;
        }
    });
});