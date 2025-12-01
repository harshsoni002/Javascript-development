const favMovie ="kill";
let guess=prompt("Guess my favorite movie name:");
while((guess!=favMovie) && (guess!="quit")){
   
    guess=prompt(" wrong ! Re-Enter the movie name");
}
if(guess==favMovie){
    console.log("congrats!!");
}else{
    console.log("you quit");
}