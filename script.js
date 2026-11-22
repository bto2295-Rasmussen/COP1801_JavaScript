//Prompting user for first name
let Fname = window.prompt("Enter your first name: ");
//My welcome message
const welcomeMessage = "Hello " + Fname + "!"; //The + is concatenating the strings. I stopped and tested this against my live server and it works!
//Now we need Pie to be 7 digits.
const piValue = 3.1415926;
//Now I get to do what I actually learned in class, prompt a user for a string, convert it to a number and store the value.
let myFavNum = Number(window.prompt("Enter your favorite number: ")); //Well that took a hour but without window.prompt my console just says function and never goes to the fav number.
//This is where I learned to square something you need **
let myArea = piValue * (myFavNum ** 2);

//Here is where the results will be piped to.
document.getElementById("output").innerHTML =
//Thank you for explaining this in the live session, this confused me at first. Also the big mind altering moment when I realised we are making one calculation not 4 seperate ones to combine.
    "<p>" + welcomeMessage + "</p>" +
    "<p>Your favorite number (radius): " + myFavNum +"</p>" +
    "<p>Pi value: " + piValue + "</p>" +
    "<p>The circle's area is: " + myArea + "</p>"; 
