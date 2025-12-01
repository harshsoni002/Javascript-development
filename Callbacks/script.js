sum(displaypage,1,3);

function sum(callback,x,y){
    let result=x+y;
    callback(result);

}

function displayconsole(result){
    console.log(result);
}

function displaypage(result){
    document.getElementById("myh1").textContent=result;
}