/*
const prompt = require("prompt-sync")();
let a = prompt("What is your name? ");
if (a % 2 == 0)
{
    console.log("gururaj");
}
else
{
    console.log("siddharth");
}




const prompt = require("prompt-sync")();
let a=prompt("Enter a Number1 : ");
let b=prompt("Enter a Number2 : ");
let c=prompt("Enter a choice : ");

switch(c)
{
    case "1":
        let add = a+b;
        console.log(add);
        break;
        case "2":
            let sub = a-b;
            console.log(sub);
            break;
            case "3":
                mul=a*b;
                console.log(mul);
                break;
                default:
                    console.log("Not a number");
                    break;

}



for(let i=0;i<5;i++)
{
    console.log("hi repeate me");
}





do
{
    console.log("dont repeate me bro");
}
while(true)
{
    console.log("hi repeate me");
}

*/

//
// let add = function solve(a, b) {
//     return a + b;
// };
//
// console.log(add(1, 2));


// let add=((a,b) =>{
//     if(true)
//     {
//         return a+b;
//     }
// })

// console.log(add(1,2));





function guru(callback1)
{
    console.log("Hlo Bro");
    callback1();

}

function callback1()
{
    console.log("Hi bro");
}



guru(callback());
console.log(guru(callback()));



