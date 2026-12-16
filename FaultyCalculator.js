// Faulty Calculator
const prompt = require('prompt-sync')(); 
function wrongcal(operator,a,b){
    if(operator == "+"){
        console.log(a - b);
    }

    if(operator == "-"){
        console.log(a / b);
    }

    if(operator == "*"){
        console.log(a + b);
    }

    if(operator == "/"){
        console.log(a ** b);
    }
}

function rightcal(operator,a,b){
    if(operator == "+"){
        console.log(a + b);
    }

    if(operator == "-"){
        console.log(a - b);
    }

    if(operator == "*"){
        console.log(a * b);
    }

    if(operator == "/"){
        console.log(a / b);
    }
}

console.log("===================================");
console.log("        Faulty Calculator");
console.log("===================================");

while(true){
let random=Math.random();

if(random<0.1){
    let a = Number(prompt("Enter first number: "));
    let b = Number(prompt("Enter second number: "));
    let operator = prompt("Enter operator (+, -, *, /): ");
    wrongcal(operator, a, b);
    console.log(random);
    }

else{
    let a = Number(prompt("Enter first number: "));
    let b = Number(prompt("Enter second number: "));
    let operator = prompt("Enter operator (+, -, *, /): ");
    rightcal(operator, a, b);
    console.log(random);
    }
}