// console.log("hello");
// console.log("i like pizza");

// window.alert("this is the alert");
//this is the comment 

// document.getElementById("myH1").textContent='Hello ji, I am learnig you. ';
// document.getElementById("myP").textContent='I want to learn you and i am doing this work.';

/*
this 
is 
the
 comment
*/
// variable = A container that stores a value .
//            Behaves as if it were the valueit contains.
//  1.Declaration let x;
//  2.Assignment x=100;

// let x;
// x=100;
// console.log(x);

// let age=25;
// console.log(typeof age);
// // console.log(age);
// console.log(`you are ${age} year old`);

// string
// let firstname="malik";
// console.log(firstname)
//${age}=it is the place holder

// let fullname ="harsh soni";
// let age =25;
// let isstudent =false;

// document.getElementById("p1").textContent=`your name is:${fullname}`;
// document.getElementById("p2").textContent=`you are ${age} years old`;
// document.getElementById("p3").textContent=`Enrolled:${isstudent}`;

//arithmatic operator
// let student=30;
// student=student+1;//or 
// student+=1;
// student=student-1;
// student=student*1;
// let extrastudent=student%3;

// console.log(student);


//how to accept user input
//1.easy way=window promot
//2.professinal way=html textbox
//1
// let username;
// document.getElementById("myB").onclick=function(){
//     username=document.getElementById("Ip").value;
//     // console.log(username);
//     document.writeln(username);
// }
const PI=3.14159;
let radius;
let circumferrence;

document.getElementById("myB").onclick=function(){
    radius=document.getElementById("Ip").value;
    radius=Number(radius);
    circumferrence=2*PI*radius;
    document.getElementById(`h1`).textContent=circumferrence+"cm";
}