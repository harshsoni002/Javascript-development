const Inp=document.getElementById("Inp");
const Pass=document.getElementById("Pass");
const btn=document.getElementById("btn");

const message=document.getElementById("message");
let islogged=false;
 btn.onclick=function(){
while(! islogged){
  
    if(Inp.value==="Harshsoni_02" && Pass.value==="Harsh@123"){
      message.textContent=`✅ you are logged in.`;
    islogged=true;}
    else{
        message.textContent=`❌ invailid credencials! please enter the correct credencials.`;
       break;
    } 
 }
}

