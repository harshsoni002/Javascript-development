const textBox=document.getElementById("textBox");
const forenheit=document.getElementById("forenheit");
const celcius=document.getElementById("celcius");
const result=document.getElementById("result");

let temp;
function convert(){
    if(forenheit.checked){
      temp=Number(textBox.value);
      temp=temp*9/5+32;
      result.textContent=temp.toFixed(1)+""+"F";
    }
    else if(celcius.checked){
       temp=Number(textBox.value);
      temp=(temp-32)*(5/9);
      result.textContent=temp.toFixed(1)+""+"C";
    }
    else{
        result.textContent="select a unit";
    }
}