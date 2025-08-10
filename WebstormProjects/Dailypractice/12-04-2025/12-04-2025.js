/*function f()
{
    setTimeout(()=>
    {
        console.log("gururaj")
    },2000)
    setInterval(()=>
    {
        console.log("gururaj")
    },2000)
    if(true)
    {
        console.log("gururaj");
    }
}

f()*/


/*let Delivery=new Promise(function (resolve,reject)
{
    let food=true;
    if(food)
    {
        console.log("Deleting...")
        resolve("delivered")
    }
    else
    {
        console.log("Deleting...")
        resolve("not delivered")
    }
});

Delivery
    .then(function(delivered)
    {
        console.log(delivered);
    })
    .catch(function(err)
    {
        console.log(err);

    })*/


/*class Encapsulation
{
    constructor(name,age)
    {
        this.name = name;
        let privateage=age;

        this.getage=function ()
        {
            return privateage;
        }
    }


}

let a=new Encapsulation("kanakadas",25)
console.log(a.getage())
console.log(a.privateage)*/


/*class Encapsulation
{
    constructor(name,age)
    {
        this.name = name;
        let privateage=age;

        this.getage=function ()
        {
            return privateage;
        }
    }
}

let a=new Encapsulation("Encapsulation",25);
console.log(a.privateage)
console.log(a.getage());*/


class Abstraction
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;

        this.switch=="on"

    }

    button()
    {
        if(this.switch==="on")
        {
            console.log("lights on")
            this.switch="off"
        }
        else
        {
            console.log("lights off")
        }
    }
}

let a=new Abstraction("gururaj",25);
a.button()











