function saveToDb(data){
    return new Promise((resolve,reject)=>{
        let internetSpeed=Math.floor(Math.random()*10)+1;
        if(internetSpeed>4){
            resolve("success: data was sasved");
        }else{
            reject("Failure: weak connection");
        }
    });
}

saveToDb("hello")
.then((result)=>{
 console.log("detail saved",result);
return saveToDb("helloWorld");
})
.then((result)=>{
    console.log("data2 was saved",result);
    return saveToDb("promish chaining");
})
.then((result)=>{
    console.log("data3 was saved",result);

})
.catch((error)=>{
 console.log("promise was rejected",error);
});