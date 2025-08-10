/*
function f()
{

    setTimeout(()=>
    {
        console.log("Dailypractice");
    },2000)

    setInterval(()=>
    {
        console.log("Dailypractice");
    },2000)
    setAlert("Dailypractice");



    if(true)
    {
        console.log("gururaj")
    }
}

f();
*/

/*function f(a,b) {

        return a + b;
}
let a = f(1,2)

console.log(a)*/

/*let array=[1,2,3]
let [first,second,third] = array;
console.log(first);
console.log(second);
console.log(third);*/


/*let array=[1,2,3,4,5]
console.log(...array)*/

/*let a=new Promise(function (resolve,pending)
{
    let food=true;
    if(food)
    {
        console.log("resolve")
    }
    else
    {
        console.log("pending")
    }
});

a
    .then(function (message)
    {
    return message
})
.catch(function (error)
{
    return error;
})*/




/*let object=
    {
        name:"gururaj",
        age:23
    }

    console.log(object.age);
    console.log(object.name);*/




/*let gur= (a,b)=>
{
    return a+b;
}
console.log(gur(1,2));*/


/*class Gururaj
{
    constructor(name,age)
    {
        this.name = name;
        let privateage=age;

        this.get=function ()
        {
            return privateage;
        }

    }
}
let a=new Gururaj("John",25);
console.log(a.get());*/



/*class Abstraction
{
    constructor(name,age)
    {
        this.name = name;
        this.age=age;
        this.switch = "on";

    }


    button()
    {

        if(this.switch === "on")
        {
            console.log("on");
            this.switch = "off"
        }
        else
        {
            console.log("off");
        }
    }


}

let a= new Abstraction();

// console.log(a.button());
a.button();
a.button();*/


/*class Inheritance
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }

    eat()
    {
        console.log(`${this.name}`);
    }
}


class Inheritance1 extends Inheritance
{
    eat()
    {
        console.log(`${this.name}`);
    }
}

let a=new Inheritance("gururaj",25);
a.eat()

let b=new Inheritance1("siddu",29);
b.eat()*/






















