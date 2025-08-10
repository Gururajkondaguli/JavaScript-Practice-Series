/*let ak=function f()
{

    setTimeout(()=>
    {
        console.log("setting time out bro")
    },2000);

    setInterval(()=>
    {
        console.log("setting time out bro")
    },2000)
    setAlert("setting time out bro");


    if(true)
    {
        console.log("gururaj");
    }
}
ak();

if(true)
{
    console.log("gururaj");
}
else
{
    console.log("gururaj");
}*/


/*let delivery=new Promise(function (resolve, reject)
{
    if (food=true);
 if(food)
 {
     console.log("delivered");
 }
 else
 {
     console.log("not delivered");
 }
})

.then(function (message)
{
    return message;

})
    .catch(function (error)
    {
        return error;
    })*/



/*class Encapsulation {
    constructor(name, age) {
        this.name = name;

        let privateage = age;


        this.getAge = function () {
            return privateage + " gdddddddddddddddddddddddddddddddddddddddddddd";
        };
    }
}

let ak = new Encapsulation("gggggggggggggggggggggghj", 2000);
console.log(ak.name);
console.log(ak.age)
console.log(ak.getAge()); */

class Inheritance
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
    }

    eat()
    {
        console.log(this.name,this.age);
    }

}

class Inherit extends Inheritance
{
    eat()
    {
        console.log(this.name,this.age)
    }
}



let pk=new Inheritance("siddharth",8888);
console.log(pk.eat());



let ak=new Inherit("guru",25);
console.log(ak.eat());


class Abstraction
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
        this.switch="on";
    }

    swictch1()
    {
        if(this.switch==="")
        {

        }
        else
        {

        }
    }

}


































