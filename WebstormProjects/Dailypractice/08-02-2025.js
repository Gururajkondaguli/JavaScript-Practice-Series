function guru(callback)
{
    console.log("Processing  wait..................");
    callback;
    setTimeout(()=>
    {
        console.log("gururaj setted time");
    },5000)


}

function siddu()
{
    console.log("siddharth i am processing bro");
}


guru(siddu());