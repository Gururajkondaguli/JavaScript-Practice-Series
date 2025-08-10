/*function f()
{
    setTimeout(()=>
    {
        console.log("F");
    })
    setInterval(()=>
    {
        console.log("F");
    })
    // setAlert(true);
    if(true)
    {
        console.log("gururaj")
    }
}

f()*/


/*
let array=[1,2,3,4,5,6,7,8,9];
let [first,second,third,fourth] = array;
console.log(first);
console.log(second);
console.log(third);
console.log(fourth);

let object=
    {
        name:"gururaj",
        age:26,
        gender:"male"
    }
    console.log(object.name);
console.log(object.age);
console.log(object.gender);

let arrow = (a,b) =>
{
    return a+b;
}

console.log(arrow);*/


/*let anup=new Promise(function (resolve,pending)
{
    let food=false;
 if(food)
 {
     console.log("Waiting for practice...");
 }
 else
 {
     console.log("Waiting for practiceddddddddddddddd...");
 }
})

anup
    .then(function (message)
    {
       return message;
    })
    .catch(function (message)
    {
        return message;
    })*/

/*class Encapsulation
{
 constructor(name,age)
 {
     this.name = name;
     let privateage=age;

     this.getage=function ()
     {
      return privateage
     }
 }
}

let a = new Encapsulation("gururaj",5)
console.log(a.privateage)
console.log(a.getage())*/


/*class Abstraction
{
         constructor(name,age)
         {
             this.name = name;
             this.switch ="on";
         }

         button()
         {
             if(this.switch =="on")
             {
                 console.log("button");
                 this.switch =="off"
             }
             else
             {
                 console.log("button1");
             }
         }
}

let a=new Abstraction("gughfjfklvlfvn",256)
console.log(a.button())*/



class Abstraction
{
    constructor(name,age)
    {
        this.name = name;
        this.switch ="on";
    }

    ear()
    {
        console.log(this.name);
    }


}

class Abstraction1 extends Abstraction
{
    ear()
    {
        console.log(this.name);
    }
}

let a=new Abstraction("gughfjfklvlfvn",256)
console.log(a.ear())
let b=new Abstraction1("gughfjfk",256)
console.log(b.ear())























