//===================================================== 
// Name         : Module 06 Assignment
// Author       : Brandon Ortiz 
// Description  : Scooby doo/Scrappy
//======================================================

main(); 

function main(){
    let scrappy = constructorScrappy();
    let scooby = constructorScooby();
    //console.log(scrappy.myGreeting());
    //console.log(scooby.myGreeting());
    //displaymyDogConst(.mygreeting);
    let choice = prompt("Choose your dog: Scooby-doo or Scrappy-doo");
    choice = choice.toLowerCase();
    if (choice === "scooby-doo" || choice === "scooby doo" || choice === "scoobydoo"){
        displayDog(scooby);
        document.getElementById("output").innerHTML += "<p>" + scooby.myGreeting() + "</p>";
    }
    else if (choice === "scrappy-doo" || choice === "scrappy doo" || choice === "scrappydoo"){
        displayDog(scrappy);
        document.getElementById("output").innerHTML += "<p>" + scrappy.myGreeting() + "</p>"; 
    }
    else {
        document.getElementById("output").innerHTML = "<p> That dog doesn't exist in this world!</p>";
    }
    //displayDog(scooby);
    //displayDog(scrappy);
    
}
function Dog(name, show, role, color, breed, mySound, canTalk){
    this.name = name;
    this.show = show;
    this.role = role;
    this.color = color;
    this.breed = breed;
    this.mySound = mySound;
    this.canTalk = canTalk;
   
    this.myGreeting = function(){ 
        if (this.canTalk === true){
                return "Jee Shaggy, " + this.name + ". Who knew I could talk!";
        } else {
            return "Hi I am " + this.name + ". I cannot talk.";
        }
    };
}
function constructorScooby(){
    let scooby = new Dog("Scooby-doo", "Scooby-doo", "Main Character", "Brown with black spots", "Great Dane", "Scooby doobie dooo!", true)
    return scooby;
};
function constructorScrappy(){
    let scrappy = new Dog("Scrappy-doo", "The show riding on my uncle coattails, Scooby-Doo", "I am Scooby-Doo's best nephew", "Light brown", "Great Dane", "Lemme at em!", true ) //He doesnt shut up!
    return scrappy;
}

//Time to display this!
/*function displayscooby(dog){
    document.write("<h2>Scooby-Doo Constructor example</h2>");
    document.write("I am " + dog.name + "<br>");
    document.write("My show is called: " + dog.show + "After me of course!<br>");
    document.write("My role is " + dog.role + "<br>");
    document.write("My fur is " + dog.color + "<br>");
    document.write("The breed I am from is " + dog.breed + "<br>");
    document.write("The sound I love to make is " + dog.mySound + "<br>");
    document.write("Can I talk? " + dog.canTalk + "<br>");
}
function displayscrappy(dog){
    document.write("<h2>Scooby-Doo Constructor example</h2>");
    document.write("I am " + dog.name + "<br>");
    document.write("My Uncles show is called: " + dog.show + "They need to pay me more<br>");
    document.write("My role is " + dog.role + "<br>");
    document.write("My fur is " + dog.color + "<br>");
    document.write("The breed I am from is " + dog.breed + "<br>");
    document.write("The sound I love to make is " + dog.mySound + "<br>");
    document.write("Can I talk? " + dog.canTalk + "<br>");
}*/
function displayDog(dog){
    let output = ""; //Lets use that output we established in HTML
    for (let property in dog) {
        if (property !== "myGreeting") {
            output += "<p>" + property + ": " + dog[property] + "</p>";
        }
    }
    document.getElementById("output").innerHTML = output;
}
