
class Animal
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
        this.switch = "on";
    }


    eat()
    {
        if(this.switch === "off")
        {
            console.log("switch is off bro");
            this.switch == "on";
        }
        else
        {
            console.log("switch is on bro");
        }
    }


}

let a=new Animal("guru",25);
console.log(a.eat())

