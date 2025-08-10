let samsung=new Promise(
    function (resolve, reject)
    {

        let battery=true
        if(battery)
        {
            resolve("samsung is ok")
        }
        else
        {
            reject("samsung is dead")
        }
    }
)


let mi=new Promise(
    function (resolve, reject)
    {

        let screen=true
        if(screen)
        {
            resolve("screen is ok")
        }
        else
        {
            reject("screen is dead")
        }
    }
)


let realme=new Promise(
    function (resolve, reject)
    {

        let screen=true
        if(screen)
        {
            resolve("camera is ok")
        }
        else
        {
            reject("camera is dead")
        }
    }
);



samsung
    .then(function (message) {
        console.log(message);
        return mi;
    })
    .then(function (message) {
        console.log(message);
        return realme;
    })
    .then(function (message) {
        console.log(message);
    })
    .catch(function (error) {
        console.log(error);
    });






/*let samsung = new Promise(function (resolve, reject) {
    let battery = true;
    if (battery) {
        resolve("samsung is ok");
    } else {
        reject("samsung is dead");
    }
});

let mi = new Promise(function (resolve, reject) {
    let screen = true;
    if (screen) {
        resolve("screen is ok");
    } else {
        reject("screen is dead");
    }
});

let realme = new Promise(function (resolve, reject) {
    let camera = true;  // Corrected variable name here
    if (camera) {
        resolve("camera is ok");
    } else {
        reject("camera is dead");
    }
});

samsung
    .then(function (message) {
        console.log(message);
        return mi;
    })
    .then(function (message) {
        console.log(message);
        return realme;
    })
    .then(function (message) {
        console.log(message);
    })
    .catch(function (error) {
        console.log(error);
    });*/
