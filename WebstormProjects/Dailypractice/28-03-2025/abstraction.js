class Abstraction
{
    constructor(name,age)
    {
        this.name=name;
        this.age=age;
        this.switch=`on`;
    }


    switch()
    {
        if(this.switch===`on`)
        {
            console.log("switch is  on");
            this.switch==`off`
        }
        else
        {
            console.log("switch is  off");
        }
    }

}

 let ak=new Abstraction("ak",25);
console.log(ak.switch);





