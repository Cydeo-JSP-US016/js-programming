

let variable;

console.log(typeof variable);

variable = 300;

console.log(typeof variable);

console.log("============================");

let actualText = "Contact us";
let expectedText = "contact US";


console.log(actualText);
console.log(expectedText);

console.log(actualText === expectedText); // false

console.log(actualText.toLowerCase() === expectedText.toLowerCase()); // true
//                "contact us"       ===    "contact us"  


let expectedNumber = 100;
let actualNumber = "100";

console.log(expectedNumber === actualNumber); // false
console.log(expectedNumber == actualNumber); // true

console.log("============================");

let environment = "dev";

if (environment === "test"){
    console.log("Running in test environment");
}else if(environment === "dev"){
    console.log("Running in development environment");
}else if(environment === "stage"){
    console.log("Running in staging environment");
}else if(environment === "prod"){
    console.log("Running in production environment");
}else{
    console.log("Unknown environment");
}

console.log("============================");


switch (environment) {
    case "test":
        console.log("Running in test environment");
        break;
    case "dev":
        console.log("Running in development environment");
        break;
    case "stage":
        console.log("Running in staging environment");
        break;
    case "prod":
        console.log("Running in production environment");
        break;
    default:
        console.log("Unknown environment");
}

console.log("============================");


let browser = "chrome";

if(browser === "chrome"){
    console.log("Google Chrome is selected");
}else if(browser === "firefox"){
    console.log("Firefox is selected");
}else if(browser === "safari"){
    console.log("Safari is selected");
}else if(browser === "edge"){
    console.log("Microsoft Edge is selected");
}else{
    console.log("Unknown browser");
}

console.log("============================");

let times = 10;

// create a loop with 10 iterations.
for(let i = 0; i < times; i++){
    console.log("Click the button");
}

console.log("============================");

let str = "PLAYWRIGHT";

for(let i = 0; i < str.length; i++){
    console.log(str[i]);
}

console.log("============================");

for(let each of str){
    console.log(each);
}

console.log("============================");

let dropDownOptions = ["Option 1", "Option 2", "Option 3", "Option 4", "Option 5"];

for(let each of dropDownOptions){
    console.log(each);
}

console.log(dropDownOptions.length === 5);

console.log("============================");

let complexString = "987654qewrytoypkags3210!@#$%^"; 

let digitsOnly = complexString.replace(/\D/g, "");

console.log(digitsOnly); // "9876543210"

let lettersOnly = complexString.replace(/[^a-zA-Z]/g, "");

console.log(lettersOnly); // "qewrytoypkags"

let specialCharsOnly = complexString.replace(/[a-zA-Z0-9]/g, "");

console.log(specialCharsOnly); // "!@#$%^"

let email = "cydeoschool@gmail.com";

let domain = email.split("@")[1];

console.log(domain); // "gmail.com"

console.log("=================");

