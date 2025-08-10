/*let a="gururaj";


console.log(a.toLowerCase());
console.log(a.toUpperCase());

console.log(a.slice(1,4));*/


const prompt = require("prompt-sync")();
let a=prompt("Enter the size of the Array");
let ar=new Array(a);


for(let i=0;i<=a;i++)
{
    ar[i]=prompt("enter elements");
}

for(let i=0;i<=a;i++)
{
    console.log(ar[i] );
}