/*
let sk=function  gururaj(callback1)
{

    callback1
    if(true)
    {
        console.log("gururaj");
    }
}
function gururaj1()
{
    console.log("gururaj");
}

sk(gururaj1());*/



/*function gururaj(resolve,pending)
{
    resolve=true;
    if(resolve)
    {
        console.log(resolve);
    }
    else
    {
        console.log(resolve);
    }
}*/


/*let a=
    {
        name:"guru",
        age:30,
        sirname:"kondaguli"
    }

console.log(a.name,a.age,a.sirname);*/


const prompt=require("prompt-sync")();
let a=parseInt(prompt("enter a number: "))
let b=parseInt(prompt("enter another number: "))
let c=a+b;
console.log(c);


// JavaScript, the prompt-sync module takes user input as a string by default. Since a and b are both strings, when you use c = a + b, it performs string concatenation instead of addition.

