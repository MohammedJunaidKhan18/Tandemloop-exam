const readline = require('readline');

function generateOddSeries(n) {
    let limit = n;
    if (n % 2 === 0) {
        limit = n - 1;
    }

    const result = [];
    for (let i = 1; i <= limit * 2; i += 2) {
        result.push(i);
    }
    return result;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Enter a positive integer: ', (input) => {
    const num = parseInt(input, 10);

    if (!Number.isInteger(num) || num <= 0) {
        console.log('Please enter a valid positive integer.');
    } else {
        console.log(generateOddSeries(num).join(', '));
    }

    rl.close();
});
