/*let task1=new Promise(
    function(resolve,reject)
    {

        let sk=true
        if(sk)
        {
            resolve("task1 is resolved");
        }
        else
        {
            resolve("task1 is not resolved");
        }
    }
);


let task2=new Promise(
    function(resolve,reject)
    {

        let gk=true
        if(gk)
        {
            resolve("task2 is resolved");
        }
        else
        {
            resolve("task2 is not resolved");
        }
    }
)



    task2
.then(function (message) {
    console.log(message);

    return task2;
   

})

    .then(function (message) {
        console.log(message);


    })

    .catch(function (error) {
        console.log(error);
    });*/





/*

let task1 = new Promise(function (resolve, reject) {
    let sk = true;
    if (sk) {
        resolve("task1 is resolved");
    } else {
        reject("task1 is not resolved");
    }
});

let task2 = new Promise(function (resolve, reject) {
    let gk = true;
    if (gk) {
        resolve("task2 is resolved");
    } else {
        reject("task2 is not resolved");
    }
});

task1
    .then(function (message) {
        console.log(message); // Logs task1 result
        return task2; // Return task2 promise
    })
    .then(function (message) {
        console.log(message); // Logs task2 result
    })
    .catch(function (error) {
        console.log(error); // Logs any errors that occur during any promise resolution
    });

*/
