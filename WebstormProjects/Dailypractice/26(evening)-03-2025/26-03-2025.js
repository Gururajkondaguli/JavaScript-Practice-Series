/*
function guru()
{

    setAlert(() => {
        console.log("gururaj1");
        alert("gururaj1");
    });

    setTimeout(()=>
    {
        console.log(`gururaj2`);
    },2000);
    setInterval(()=>
    {
        console.log(`gururaj3`);
    },2000)
    if(true)
    {
        console.log("gururaj");
    }
}

guru();
*/



/*let Array=["KONDAGULI","KONDAGULI1","KONDAGULI12","KONDAGULI12111"];
let [first,second,third,forth]=Array;
console.log(first);
console.log(second);*/


/*

let Object=
    {
        name:"gururaj",
        age:25,
        class:22
    }

    console.log(Object);
*/













/*
class gururaj
{
    constructor(name,age)
    {
        this.name=name;
        let privateAge=age;

        this.getAge=function (age)
        {
         return privateAge;
        };
    }
}

let ak=new gururaj("guru",20);
console.log(ak.setAge);
console.log(ak.getAge());*/



class Animal
{
    constructor(name,age)
    {
        this.name = name;
        this.age = age;
    }
    eat()
    {
        console.log("i am eating")
    }
    bite()
    {
        console.log(`${this.name} i am eating`)
    }
}


class Monkey extends Animal
{
    bite1()
    {
        console.log(`${this.name} i am eating1`)
    }
}

let a= new Animal("guru",20);
let b=new Monkey("siva",33);


console.log(a.bite());
console.log(b.bite1());