class Animal
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }

    eat()
    {
        console.log(this.name + "Animal is Eating");
    }

    bite()
    {
        console.log("Animal is Biting");
    }


}


class Monkey extends Animal
{
    jump(name,age)
    {
        console.log( this.name +  "Just Just Just");
    }

    bite()
    {
        super.bite();
    }
}

let a=new Animal("guru",25);
console.log(a.bite())


let b=new Monkey("gururaj",25);
 
console.log(b.bite());

