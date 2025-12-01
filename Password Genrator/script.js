
function genratepassword(passwordlength,includeLowercase, includeUppercase,includeNumber, includeSymbol){

const lowercaseChars="abcdefghijklmnopqrstuvwxyz";
const uppercaseChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars="0123456789";
const symbolChars="!@#$%^&*()_+=";

let allowedChars="";
let password="";

allowedChars +=includeLowercase?lowercaseChars:"";
allowedChars +=includeUppercase?uppercaseChars:"";
allowedChars +=includeNumber?numberChars:"";
allowedChars +=includeSymbol?symbolChars:"";

// console.log(allowedChars);

if(passwordlength<=0){
    return`(password lenth must be at least 1)`;
}
if(allowedChars.length===0){
    return`(at least 1 set of the character needs to be selected )`;


}
for (let i=0;i<passwordlength;i++){
    const randomIndex= Math.floor(Math.random()*allowedChars.length);
    password +=allowedChars[randomIndex];
}



return password;
}

const passwordlength=12;
const includeLowercase=true;
const includeUppercase=true;
const includeNumber=true;
const includeSymbol=true;

  const password=genratepassword(passwordlength,
    includeLowercase,
    includeUppercase,
    includeNumber,
    includeSymbol);
   console.log(`Generated password:${password}`);

//chat gpt code corect
// function generatePassword(passwordlength, includeLowercase, includeUppercase, includeNumber, includeSymbol) {
//   const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
//   const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//   const numberChars = "0123456789";
//   const symbolChars = "!@#$%^&*()_+=";

//   let allowedChars = "";
//   let password = "";


//  allowedChars +=includeLowercase?lowercaseChars:"";
//  allowedChars +=includeUppercase?uppercaseChars:"";
//  allowedChars +=includeNumber?numberChars:"";
//  allowedChars +=includeSymbol?symbolChars:"";

// //   if (includeLowercase) allowedChars += lowercaseChars;
// //   if (includeUppercase) allowedChars += uppercaseChars;
// //   if (includeNumber) allowedChars += numberChars;
// //   if (includeSymbol) allowedChars += symbolChars;

//   if (passwordlength <= 0) {
//     return "(password length must be at least 1)";
//   }

//   if (allowedChars.length === 0) {
//     return "(at least 1 set of characters needs to be selected)";
//   }

//   for (let i = 0; i < passwordlength; i++) {
//     const randomIndex = Math.floor(Math.random() * allowedChars.length);
//     password += allowedChars[randomIndex];
//   }

//   return password;
// }

// const passwordlength = 12;
// const includeLowercase = true;
// const includeUppercase = true;
// const includeNumber = true;
// const includeSymbol = true;

// const password = generatePassword(
//   passwordlength,
//   includeLowercase,
//   includeUppercase,
//   includeNumber,
//   includeSymbol
// );

// console.log(`Generated password: ${password}`);
