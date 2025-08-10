let orderfood=new Promise(function(resolve,reject)
{
    let food=true;
    if(food)
    {
        resolve("food delivered");
    }
    else
    {
        reject("food not delivered");
    }
});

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





