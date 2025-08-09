const readline = require('readline');

class Calculator {
    setValues(a, b, operation) {
        this.a = a;
        this.b = b;
        this.operation = operation.toLowerCase();
    }

    calculate() {
        switch (this.operation) {
            case 'add':
                return this.a + this.b;
            case 'subtract':
                return this.a - this.b;
            case 'multiply':
                return this.a * this.b;
            case 'divide':
                return this.b !== 0 ? this.a / this.b : 'Error: Division by zero!';
            default:
                return 'Invalid operation!';
        }
    }
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const calc = new Calculator();

rl.question('Enter first number (a): ', (num1) => {
    rl.question('Enter second number (b): ', (num2) => {
        rl.question('Enter operation (add, subtract, multiply, divide): ', (op) => {
            calc.setValues(parseFloat(num1), parseFloat(num2), op);
            console.log(`Result: ${calc.calculate()}`);
            rl.close();
        });
    });
});
