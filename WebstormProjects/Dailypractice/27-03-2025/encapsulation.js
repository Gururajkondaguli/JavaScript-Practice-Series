class gururaj
{
    constructor(name,age,sirname)
    {
        this.age = age
        this.name=name;
        this.Privatesirname=gururaj;

        this.getsirname=function ()
        {
         return privatesirname;
        }
    }


}

let gk=new gururaj();
console.log(this.privatesirname);
console.log(this.getsirname)