class Encapsulation
{
    constructor(name,age,model)
    {
        this.name = name;
        this.age = age;
        this.privatemodel="fvsgjfvfvc";

        this.getmodel=function ()
        {
         return this.privatemodel;
        }
    }

}

let gk=new Encapsulation("gururaj",25 );
console.log(gk.getmodel());