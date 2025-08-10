
/*
function f()
{

    setTimeout(()=>
    {
        console.log(a.eat());
    },2000)


    setInterval(()=>
    {
        console.log(a.eat());
    },2000)


    setAlert("gururaj")
    if(true)
    {
        console.log("bel");
    }
}


f();


let array=[1,2,3,4,5];
let [first,second,third]=array;
console.log(first);
console.log(second);
console.log(third);*/




/*const crypto = require('crypto');
const numbers = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function generateOTP() {
    let otp = '';
    for (let i = 0; i < 6; i++) {
        otp += numbers[crypto.randomInt(numbers.length)];
    }
    return otp;
}


console.log(generateOTP());*/

/*class Encapsulation
{
    constructor(name,age)
    {
        this.name=name;
        let privateage=age;

        this.getage=function ()
        {
            return privateage
        }
    }
}

let a=new Encapsulation("bel road colony",5);
console.log(a.getage());
console.log(a.privateage)*/


class Abstraction
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;

        this.switch1=""
    }

    switch()
    {
        if(this.switch1==="on")
        {
            console.log("switch on");
            this.switch1=="off"
        }
        else
        {
            console.log("switch off")
        }
    }
}


let b=new Abstraction("gururaj",65645)
console.log(b.switch())
























