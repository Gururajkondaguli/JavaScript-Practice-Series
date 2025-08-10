/*function gururaj()
{
    setTimeout(()=>
    {
        console.log("gururaj")
    })

    setInterval(()=>
    {
        console.log("gururaj")
    })
    setAlert("gururaj")
    if(true)
    {
        console.log("gururaj");
    }
}

gururaj()*/




/*let object={
    name:"gururaj",
    age:"25",
    sirname:"kondaguli"
}

console.log(object.name);*/

/*let Carcolour=new Promise(function gk(resolve, reject)
{
    let colour=false;
    if(colour)
    {
        console.log("changed")
    }
    else
    {
        console.log("not changed");
    }
})

Carcolour
    .then(function (message)
    {
        return message;
    })
    .catch(function (error)
    {
        return error;
    })*/

/*console.log("gururaj")
console.error("gururaj")
console.warn("gururaj")
console.table("table")*/


/*function gururaj(a,b)
{
    return a+b;

}

console.log(gururaj(1,2));*/

/*let array=[1,2,3,4,5,6];
let [first,second,third]=array;
console.log(first,second,third);*/

/*
function gururaj(callback)
{
    callback
    setTimeout(()=>
    {
        console.log("gururaj")
    },2000)
}*/

/*function callback1()
{
    setInterval(()=>
    {
        console.log("interval")
    })
}

gururaj(callback1())*/


/*class encapsulation
{
    constructor(name,age)
    {
        this.name = name;
        let privateage = age;

        this.getage=function ()
        {
         return privateage;
        }
    }
}

let gk=new encapsulation("gurur",25)
console.log(gk.privateage)
console.log(gk.getage())*/

/*class encapsulation
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }
}

class class1 extends encapsulation
{
       if()
       {
           console.log(this.name,this.age)
       }
}

let gk=new encapsulation("gurur",25)
let sk=new class1("gururaj",29)
console.log(sk.name);
console.log(sk.age);*/


/*class encapsulation
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }

    eat()
    {
        console.log(this.name,this.age)
    }
}

class class1 extends encapsulation
{
    if()
    {
        console.log(this.name,this.age)
    }

    eat()
    {
        console.log(this.name,this.age)
    }
}

let gk=new encapsulation("gurur",25)
let sk=new class1("gururaj",29)


/!*console.log(sk.name);
console.log(sk.age);*!/

console.log(gk.eat());
console.log(sk.eat());*/


class Class
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
        this.switch1='off';
    }

    switch()
    {
        if(this.switch1==='off')
        {
            console.log("switch is on")
            this.switch1=='off'
        }
        else
        {
            console.log("switch is off")
        }
    }

}

console.log(Class.switch());






























