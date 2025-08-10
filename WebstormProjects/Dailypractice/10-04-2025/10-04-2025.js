/*function gururaj()
{
    setTimeout(()=>
    {
        console.log("Gururaj");
    },2000)
    setInterval(()=>
    {
        console.log("Gururaj");
    },2000)
    if(true)
    {
        console.log("gururaj")
    }
}
gururaj()*/

/*let a=gururaj( () =>
{
    console.log("gururaj");
})*/


/*
class Person {
    // Private property (using closures)
    #name;
    #age;

    constructor(name, age) {
        this.#name = name;
        this.#age = age;
    }

    // Getter for name
    getName() {
        return this.#name;
    }

    // Setter for name
    setName(name) {
        this.#name = name;
    }

    // Getter for age
    getAge() {
        return this.#age;
    }

    // Setter for age
    setAge(age) {
        if (age > 0) {
            this.#age = age;
        } else {
            console.log('Please provide a valid age.');
        }
    }

    // Private method (can also be used inside the class)
    #printDetails() {
        console.log(`Name: ${this.#name}, Age: ${this.#age}`);
    }

    // Public method calling private method
    printPersonDetails() {
        this.#printDetails();
    }
}

// Creating a new Person object
let person1 = new Person('John', 25);

// Accessing the encapsulated properties through getters
console.log(person1.getName());  // Output: John
console.log(person1.getAge());   // Output: 25

// Setting new values using setters
person1.setName('Jane');
person1.setAge(30);

// Accessing updated values
console.log(person1.getName());  // Output: Jane
console.log(person1.getAge());   // Output: 30

// Trying to access private property directly will throw an error
// console.log(person1.#name); // SyntaxError: Private field '#name' must be declared in an enclosing class

// Using the public method to access private method
person1.printPersonDetails();  // Output: Name: Jane, Age: 30*/

/*function func()
{
    setTimeout(()=>
    {
       console.log("gururaj");
    },2000)

    setInterval(()=>
    {
        console.log("gururaj");
    },2000)

    if(true)
    {
        console.log("bit manipulation");
    }
}
func();*/



/*class Encapsulation
{

    constructor(name,age)
    {
        this.name = name;
        let privateage=age;

        this.getAge = function ()
        {
            return privateage;
        }
    }

}

let a=new Encapsulation("gururaj",20);
console.log(a.name);
console.log(a.privateage);
console.log(a.getage);*/


class Inheritance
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

class inherit1 extends Inheritance
{
    eat()
    {
        console.log(this.name,this.age)
    }
}

let a=new Inheritance("gururaj",2)
console.log(a.eat());

let b=new inherit1("gaj",34534354)
console.log(b.eat());

























