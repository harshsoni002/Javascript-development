

const students=["harsh","arun","karan"];

const ULstudents=students.map(uppercase);
console.log(ULstudents);

const LCstudents=students.map(lowercase);
console.log(LCstudents);

function uppercase(element){
    return element.toUpperCase();
}

function lowercase(element){
    return element.toLowerCase();
}