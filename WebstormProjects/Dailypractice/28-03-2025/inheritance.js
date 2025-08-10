class Inheritance
{
    constructor(name,age)
    {
        this.name = name;
        this.age=age;
    }
}
class Animal extends Inheritance
{
    eat(name)
    {
        console.log(this.name + " is animal");
    }
}
/*let jk=new Inheritance("Gururaj",25);
console.log(jk.Animal);*/

let jk=new Animal("Gururaj",25);
jk.eat();
