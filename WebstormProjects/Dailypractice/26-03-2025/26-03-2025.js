/*
function gk()
{

    setTimeout(()=>
    {
        console.log("I will see you in 2 seconds")
    },2000)



    setInterval(()=>
    {
        console.log("I will repeat for every 2 seconds")
    },2000)


    if(true)
    {
        console.log("gururaj");
    }
}

gk();*/



/*
let TajMahal=new Promise(function (resolve, reject)
{
    let rock=false;
 if(rock)

 {
     console.log("TajMahal is Building")
 }
 else
 {
     console.log("TajMahal is Collapsed")
 }
})

TajMahal.then(function (result)
{
    return result;
})
.catch(function (error)
{
    console.log(error);
});*/

/*class Gururaj
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }
}

let gk=new Gururaj("siddharth",25);
console.log(gk.name);
console.log(gk.age);*/



/*class Static
{
    static gk(a,b)
    {
        return a+b;
    }
}


console.log(a.gk(1,2));*/



/*class gururaj
{
   object={
       name:"gururaj",
       age:25
   }
}

let ak=new gururaj()
console.log(ak.object);


delete object.name;
console.log(object.name);*/



/*object={
    name:"gururaj",
    age:25
}
console.log(object.name);
// delete object.name;
object.sirname="kondaguli"
console.log(object.sirname);
console.log(object);
object.name="siddharth"
console.log(object);*/

/*
class encapsulation
{
    constructor(name,age)
    {
        this.name=name;
        let privateAge=age;

        this.getAge=function(age)
        {
            return privateAge;
        }
    }

}

let ak= new encapsulation("gururaj",25);
console.log(ak.name);
console.log(ak.privateAge);
console.log(ak.getAge());*/



/*class Animal
{
    constructor(name,colour)
    {
        this.name = name;
        this.colour = colour;
    }

    eat()
    {
        console.log(this.name + " is eating");
    }

    bite()
    {
        console.log(this.name + " is biting");
    }

}*/

/*

class Lion extends Animal
{


    kill()
    {
        console.log(this.name + " is killing");
    }

}

let ak=new Animal("elephant","black");
console.log(ak.eat());


let pk=new Lion("lion","red");
console.log(pk.kill());*/

console.log("---------------------------------------------------------------------------");

class