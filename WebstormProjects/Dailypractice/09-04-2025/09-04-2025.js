/*function func()
{

    setTimeout(()=>
    {
        console.log("gururaj")
    },2000)

    setInterval(()=>
    {
        console.log("gururaj")
    },2000)

    setAlert("gururaj")

    if(true)
    {
        console.log("gururaj")
    }
}

func()*/

/*let array=[1,2,3,4,5]
let [first,second] = array;
console.log(first);
console.log(second);*/




/*let object=
    {
        name:"gururaj",
        age:5,
        getsirname:"kondaguli"
    }

    console.log(object.name);*/

/*class guru
{
    constructor(name,age)
    {
        this.name = name;
        let privateAge = age;

        this.getAge = function ()
        {
            return privateAge;
        }
    }

}

let g=new guru("yuuuuuuuuuuug",520.0);
console.log(g.privateAge);
console.log(g.getAge());*/


class inheritance
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }

    eat()
    {
        console.log(`${this.name} is ${this.age} years old.`);
    }
}


class inheritance1 extends inheritance
{
    eat()
    {
        console.log(`${this.name} is ${this.age} years old.`);
    }
}


let a=new inheritance("gbbb",2365)
console.log(a.eat());

let b=new inheritance1("gbbbe",23)
console.log(b.eat());































