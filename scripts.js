//===================================================== 
// Name         : Module 05 Assignment
// Author       : Brandon Ortiz 
// Description  : Scooby doo!
//======================================================

main(); //Starting with main is soooo weird

function main(){//Literals
    let myDog = createmyDogLiteral();

    displaymyDogLiteral(myDog);
    //It took me way to long to realize I did not have my constructor in main -_- Only the literal. 
    let myDogConst = constructorScooby();
    myDogConst.myGreeting();
    displaymyDogConst(myDogConst);
}
function createmyDogLiteral() {
    let dog = {
        name: "Scooby-doo",
        show: "Scooby-doo",
        role: "Main Character",
        color: "Brown with black spots",
        breed: "Great Dane",
        mySound: "Scooby doobie dooo!"
    };
    return dog;
}
function displaymyDogLiteral(dog){
    document.write("<h2>Scooby-Doo Literal example</h2>");
    document.write("Dog name: " + dog.name + "<br>");
    document.write("Show: " + dog.show + "<br>");
    document.write("Role: " + dog.role + "<br>");
    document.write("Color: " + dog.color + "<br>");
    document.write("Breed: " + dog.breed + "<br>");
    document.write("Sound: " + dog.mySound + "<br>");
}
function dog(name, show, role, color, breed, mySound, canTalk){
    this.name = name;
    this.show = show;
    this.role = role;
    this.color = color;
    this.breed = breed;
    this.mySound = mySound;
    this.canTalk = canTalk;
    //Well this was a rabbit hole, I get it we can call this.myGreeting the same as we did with everything else. Brilliant
    this.myGreeting = function(){ //This was a big light bulb moment right here!
        document.write("<h2>Welcome to my Assignment 5 where I create Scooby-Doo Objects!</h2>")
    }
}
function constructorScooby(){
    let myDogConst = new dog("Scooby-doo", "Scooby-doo", "Main Character", "Brown with black spots", "Great Dane", "Scooby doobie dooo!", true)
    return myDogConst;
};//Haha I forgot my return here the first time around

//Time to display this!
function displaymyDogConst(dog){
    document.write("<h2>Scooby-Doo Constructor example</h2>");
    document.write("I am " + dog.name + "<br>");
    document.write("My show is called: " + dog.show + "After me of course!<br>");
    document.write("My role is " + dog.role + "<br>");
    document.write("My fur is " + dog.color + "<br>");
    document.write("The breed I am from is " + dog.breed + "<br>");
    document.write("The sound I love to make is " + dog.mySound + "<br>");
    document.write("Can I talk? " + dog.canTalk + "<br>");
}