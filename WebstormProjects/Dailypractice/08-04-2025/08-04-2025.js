/*
function gururaj()
{
    setTimeout(()=>{
        console.log("Gururaj");
    },2000)
    setInterval((()=>
    {
        console.log("Gururaj");
    },2000)
        setAlert("Gururaj");
    if(true)
    {
        console.log("gururaj");
    }
}

gururaj();
*/

/*class encapsulation
{

    constructor(name,age)
    {
        this.name = name;
        this.privateage = age;

        let getage=function ()
        {
            return this.privateage;
        }
    }
}
let ak=new encapsulation("gururaj",1000);
console.log(ak.privateage);
console.log(ak.getage);*/



/*class bel
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }

    eat()
    {
        console.log(this.age + " " + this.name);
    }
}

class  class1 extends bel
{

    eat()
    {
        console.log(this.age + " " + this.name);
    }
}

let ak=new bel("gururja",5000);
console.log(ak.eat());
let pk=new class1("bangalore",2000)
console.log(pk.eat());*/





class Abstraction
{
 constructor(name,age)
 {
     this.name = name;
     this.age = age;
     this.switch == "off" ;
 }
    switch1()
    {
        if(this.switch === "on")
        {
            console.log("true");
            this.switch == "off"
        }

        else
        {
            console.log("false");
        }
    }
}

let a=new Abstraction();
console.log(a.switch1());





















