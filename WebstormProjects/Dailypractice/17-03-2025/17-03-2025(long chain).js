let dosa=new Promise(function (resolve,reject,pending){
    setTimeout(()=>{
        let chatni=true;
        if(chatni)
        {
            resolve("Dosa I will Bring it");
        }
        else if (true)
        {
            resolve("Dosa I won't Bring it");
        }
        else
        {
            pending("Dosa Is in Kitchen")
        }
    },3000);

});

let idli=new Promise(function (resolve,reject,pending){
    setTimeout(()=>{
        let sambar=true;
        if(sambar)
        {
            resolve("idli I will Bring it");
        }
        else if (true)
        {
            resolve("idli I won't Bring it");
        }
        else
        {
            pending("idli Is in Kitchen")
        }
    },3000);

});

let rice=new Promise(function (resolve,reject,pending){
    setTimeout(()=>{
        let palya=true;
        if(palya)
        {
            resolve("rice I will Bring it");
        }
        else if (true)
        {
            resolve("rice I won't Bring it");
        }
        else
        {
            pending("rice Is in Kitchen")
        }
    },3000);

});


let rasam=new Promise(function (resolve,reject,pending){
    setTimeout(()=>{
        let sagu=true;
        if(sagu)
        {
            resolve("rasam I will Bring it");
        }
        else if (true)
        {
            resolve("rasam I won't Bring it");
        }
        else
        {
            pending("rasam Is in Kitchen")
        }
    },3000);

});

let uppit=new Promise(function (resolve,reject,pending){
    setTimeout(()=>{
        let saouse=true;
        if(saouse)
        {
            resolve("uppit I will Bring it");
        }
        else if (true)
        {
            resolve("uppit I won't Bring it");
        }
        else
        {
            pending("uppit Is in Kitchen")
        }
    },3000);

});











dosa
.then(function (message) {
    console.log(message);
    return idli;
})

    .then(function (message) {
        console.log(message);
        return rice;
    })

    .then(function (message) {
        console.log(message);
        return rasam;
    })

    .then(function (message) {
        console.log(message);
        return uppit;
    })
.catch(function (error) {
    console.log(error);
})













