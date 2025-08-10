const siddu=function guru()
{
    if(true)
    {
        console.log("Dailypractice starter");
    }
    else
    {
        console.log("Dailypractice starter1");
    }
}

console.log(siddu());




function guru(a,b)
{
    let sum=0;
    sum=a+b;
    return sum;
}


console.log(guru(2,3));




function gururaj(callback)
{
    callback();
    console.log("I am Doing Callback");
}

function siddharth(callback1)
{
    console.log("I am Suvarna");
    callback1();
}

function suvarna()
{
    console.log("I am Siddharth");

}


gururaj(siddharth(suvarna));



function gururaj(callback) {
    callback();
    console.log("I am Doing Callback");
}

function siddharth(callback1) {
    console.log("I am Suvarna");
    callback1();
}

function suvarna() {
    console.log("I am Siddharth");
}

gururaj(siddharth(suvarna));  // Fixed line







function gururaj()
{
    console.log("I am Siddharth");
    setTimeout(()=>{console.log("I am Siddharth");},1000);
}

gururaj();








