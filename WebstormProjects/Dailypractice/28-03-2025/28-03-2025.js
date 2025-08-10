class Encapsulation
{
    constructor(name,age,model)
    {
        this.name = name;
        this.age=age;
        this.privatemodel=model;

        this.getmodel=function()
        {
            return this.privatemodel;
        }
    }
}

let gk=new Encapsulation("gururaj",25,"hgdggcjc");
console.log(gk.getmodel());
