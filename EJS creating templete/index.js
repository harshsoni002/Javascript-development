const express=require("express");
const app=express();
const port=8080;

const path=require("path");
//using ejs
app.set("view engine","ejs");


app.set("views", path.join(__dirname,"/views"));
//views kaha pe hai exact location batane ke liye 
//chahe file ander se run karaye ya bahar se tabhi run hoga 
//can not found vies ka error nahi ayega 

app.get("/",(req,res)=>{
    // res.send("This is the root ");
    res.render("Home.ejs");
    //it is used to send the large file in form of response 
    //the file may be in form of html css js 
    //we send the files in the form of ejs files
});

app.get("/rolldice",(req,res)=>{
    let diceval=Math.floor(Math.random()*6)+1;
    res.render("rolldice.ejs",{diceval});
});

app.listen(port,(req,rep)=>{
 console.log("aap is listening");
});

app.get("/ig/:username",(req,res)=>{
let {username}=req.params;
   const igData=require("./data.json");
   const data=igData[username];

   if(data){
res.render("instagram.ejs", {data});
   }
   else{
    res.render("error.ejs");
   }


});

//#INTERPOLATION SYNTAX:-

// it refers to embedding expressions in to marked up text;