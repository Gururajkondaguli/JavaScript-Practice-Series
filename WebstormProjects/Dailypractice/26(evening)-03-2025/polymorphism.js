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