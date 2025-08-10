const prompt=require("prompt-sync")();
let a = parseFloat(prompt("Enter a number: "));
let b = parseFloat(prompt("Enter another number: "));
let c=prompt("enter a choice");

switch(c)
{
    case "1":
        let add=a+b;
        console.log(add);
        break;
    case "2":
        let sub=a-b;
        console.log(sub);
        break;
    default:
        console.log("No such number");
}