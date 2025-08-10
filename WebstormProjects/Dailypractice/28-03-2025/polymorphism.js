class Polymorphism
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }

    eat(name)
    {
        console.log(this.name);
    }
}

class Class extends Polymorphism
{
    eat()
    {
        super.eat();
    }
}

let gk=new Class("eating");
console.log(gk.eat());