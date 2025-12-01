let minNum=1;
let maxNum=100;
let answer=Math.floor(Math.random()*(maxNum-minNum)+1);

let attempts=0;
let guess;

let running=true;

while(running){
guess=    window.prompt("Enter the number between 1 and 100");
guess=Number(guess);
if(isNaN(guess)){
    window.alert("please enter the vailid number");}
else if( guess<minNum || guess>maxNum)    {
    window.alert("please enter the vailid number");
}
else{
    attempts++;
    if(guess<answer){
        window.alert("TOO LOW! TRY AGAIN.");
    }
    else if(guess>answer){
        window.alert("TOO HIGH!TRY AGAIN.");
    }
    else{
       window.alert(`CORRECT! The answer was ${answer}. it took you ${attempts} attempts`) ;
        running=false;
            }
}


}