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