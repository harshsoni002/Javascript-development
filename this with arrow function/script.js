const student = {
    name:"harsh",
    marks:95,
    prop:this,// it will point to global object
    getName: function(){
        console.log(this);// it will point to student object
        return this.name;
    },
    getmarks: ()=>{
        console.log(this);// it will point to global object
        return this.marks;
    },
    getInfo1: function(){
        setTimeout( ()=>{
            console.log(this);// it will point to student object
            console.log(this.name);
        },1000);
    },
    getInfo2: function(){
        setTimeout(function(){
            console.log(this);// it will point to global object
            console.log(this.name);
        },1000);
    } ,  
};