process.stdin.setEncoding('utf-8');

console.log("Enter first number:");
let input = [];

process.stdin.on('data', function (data) {
    input.push(data.trim());

    if (input.length === 1) {
        console.log("Enter second number:");
    } 
    else if (input.length === 2) {
        let num1 = Number(input[0]);
        let num2 = Number(input[1]);

        let sum = num1 + num2;

        console.log("Sum is: " + sum);
        process.exit();
    }
});