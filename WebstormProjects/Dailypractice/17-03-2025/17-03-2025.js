/*
const sk=function gururaj()
{
    if(true)
    {
        console.log("Apple");
    }
}

sk();*/



/*const samsung = () =>
{
    console.log("samsung");
}

samsung();*/






/*const redmi = (a,b) =>
{
    return a+b;
}

console.log(redmi(1,2));*/


/*
const guru=new function (resolve,pending){
    if(true)
    {
        resolve("it is resolved");
    }
    else
    {
        pending("it isd pending")
    }
}

.then()
{
    if
}*/




let orderfood=new Promise(function (resolve, reject) {





        setInterval(()=>
        {
            let fooddelivery=true;
            if(fooddelivery)
            {
                resolve("food delivered succefully");
            }
            else
            {
                reject("food not delivered succefully");
            }
        });
        },2000);


orderfood


    .then(
        function (message)
        {
            console.log(message);
        }

    )
.catch(
    function (message)
    {
        console.log(message);
    }
);
















