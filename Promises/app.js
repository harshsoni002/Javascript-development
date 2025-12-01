function saveToDb( data){
    return new Promise((resolve,reject) => {
        let internetSpeed=Math.floor(Math.random()*100)+1;
        if(internetSpeed>4){
            resolve("Success :data was saved");
}
else{
    reject("failure: data was not saved")
}
});
}
 let request =saveToDb("hello promise");
 request.then(()=>{
    console.log("promise was resolved");
 })
 .catch(()=>{
    console.log("promise was rejected ");
 });
