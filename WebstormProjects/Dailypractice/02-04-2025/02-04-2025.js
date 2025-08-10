/*
let guru=function f()
{

    setTimeout(()=>
    {
        console.log("gururaj")
    },2000);
    setInterval(()=>
    {
        console.log("gururaj")
    },2000);

    if(true)
    {
        console.log("gururaj")
    }
}
console.log(guru())


let delivery=new Promise(function (resolve,reject)
{
    let food=true;
    if(food)
    {
        console.log("delivered")
    }
    else
    {
        console.log("not delivered")
    }

})


.then(function(res)
{
    return res;
})
.catch(function(error)
{
    return error;
})*/



/*class Encapsulation
{
    constructor(name,age,gk)
    {
        this.name = name;
        this.age = age;
        let privategk=gk;

        this.getgk=function ()
        {
            return privategk;
        }
    }

}


let ak=new Encapsulation("gururaj",25,299)

console.log(ak.privategk)
console.log(ak.getgk())*/


/*class inheritance
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }
}

class inherit extends inheritance
{
    eat()
    {
        console.log(this.name,this.age)
    }
}

let ak=new inheritance("gururaj",25)

let pk=new inherit("siddharth",266)
console.log(pk.eat())*/


/*class inheritance
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }

    eat()
    {
        console.log(this.name, this.age);
    }
}

class inherit extends inheritance
{
    eat()
    {
        console.log(this.name,this.age)
    }
}


let pk=new inherit("gururaj",355)
console.log(pk.eat())

let nk=new inherit("siddharth",266)
console.log(nk.eat())*/




class Abstraction
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
        this.swicth="on"
    }

    switchgk()
    {
        if(this.switch==="on")
        {
            console.log("switch on")
            this.switch=="off"
        }
        else
        {
            console.log("switch off")
        }
    }
}

let ak=new Abstraction("jkdvckuvckjqvckcq",623)
console.log(ak.switchgk());



























