const readline = require('readline');

function generateOdds(a) {
    if (!Number.isInteger(a) || a <= 0) return [];
    const result = [];
    for (let i = 0; i < a; i++) result.push(2 * i + 1);
    return result;
}

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
rl.question('Enter integer a: ', (input) => {
    const a = parseInt(input, 10);
    if (!Number.isInteger(a) || a <= 0) {
        console.log('Please enter a positive integer.');
    } else {
        console.log(generateOdds(a).join(', '));
    }
    rl.close();
});
