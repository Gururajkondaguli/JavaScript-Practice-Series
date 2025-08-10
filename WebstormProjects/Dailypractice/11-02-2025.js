// function guru(a,b)
// {
//     if(true)
//     {
//         let sum=a+b;
//         console.log(sum);
//     }
//
// }
//
// guru(1,2);






let a = prompt("Enter a value a");
let b = prompt("Enter a value b");
let c = prompt("Choose an operator (+, -, *)");

a = parseFloat(a); // Ensure a is a number
b = parseFloat(b); // Ensure b is a number

switch(c) {
    case "+":
        let add = a + b;
        console.log(add);
        break;
    case "-":
        let sub = a - b;
        console.log(sub);
        break;
    case "*":
        let mul = a * b;
        console.log(mul);
        break;
    default:
        console.log("Invalid operator");
}
