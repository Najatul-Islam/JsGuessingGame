// alert("Welcome to the Guessing Game!");
let box1 = document.getElementById("box1");
let boxOne = document.getElementById("firstbox");
let inputOne = document.getElementById("startinput");
let buttonOne = document.getElementById("firstbutton");
let alertOne = document.getElementById("alert1");
// let alertOne = document.getElementById("alert1");

buttonOne.addEventListener("click", function() {
    let userInput = inputOne.value.trim().toLowerCase();
    if (userInput === "yes" || userInput === "y") {
        boxOne.innerText= "Great! Let's start the game."
        inputOne.value = "";
         box1.setAttribute("hidden",true)
             box2.removeAttribute("hidden")
    }
    else if (userInput === "") {
           alertOne.removeAttribute("hidden");
    }
    else if (userInput === "no" || userInput === "n") {
        boxOne.innerText= "No worries! Maybe next time."
        inputOne.value = "";
        box2.setAttribute("hidden",true)
    }
        // Proceed to the game logic here
        else{
            alertOne.setAttribute("hidden" , true);
             box1.setAttribute("hidden",true)
             box2.removeAttribute("hidden")
             boxTwo.innerHTML = userInput.value;
        }
    })

    let box2 = document.getElementById("box2");
let boxTwo = document.getElementById("secbox");
let inputTwo = document.getElementById("secinput");
let buttonTwo = document.getElementById("secbutton");
let alertTwo = document.getElementById("alert2");

buttonTwo.addEventListener("click", function() {
    let userInputTwo = inputTwo.value.trim().toLowerCase();
    if (userInputTwo === "") {
        alertTwo.removeAttribute("hidden");
    }
        else{
            alertTwo.setAttribute("hidden" , true);
            box2.setAttribute("hidden",true)
             box3.removeAttribute("hidden")
             boxThree.innerHTML = userInputTwo.value;
             boxThree.innerHTML= inputTwo.value
             inputTwo.value="";
            // inputTwo.innerHTML= secinput.value;
        }
    })

     let box3 = document.getElementById("box3");
let boxThree = document.getElementById("thrbox");
let inputThree = document.getElementById("thrinput");
let buttonThree = document.getElementById("thrbutton");
let alertThree = document.getElementById("alert3");

buttonThree.addEventListener("click", function() {
    let userInputThr = inputThree.value.trim().toLowerCase();
    boxThree= inputTwo.value
     if (userInputThr === "") {
       alertThree.removeAttribute("hidden");
}
        else{
            alertThree.setAttribute("hidden" , true);
            box3.setAttribute("hidden",true)
             box4.removeAttribute("hidden")
            //  boxFour.innerHTML = userInputThr.value;
             inputThree.value="";
             inputThree.innerHTML= thrinput.value;
        }
    })

      let box4 = document.getElementById("box4");
let boxFour = document.getElementById("fourbox");
let inputFour = document.getElementById("fourinput");
let buttonFour = document.getElementById("fourbutton");
let alertFour = document.getElementById("alert4");

buttonFour.addEventListener("click", function() {
    let userInputFour = inputFour.value.trim().toLowerCase();
     if (userInputFour === "") {
       alertFour.removeAttribute("hidden");
}
        else{
            alertFour.setAttribute("hidden" , true);
             box4.setAttribute("hidden",true)
              box5.removeAttribute("hidden")
              boxFive.innerText = userInputFour;
               boxFive.innerHTML = inputFour.value;
             inputFour.value="";
        }
    })

     let box5 = document.getElementById("box5");
let boxFive = document.getElementById("fivebox");
let inputFive = document.getElementById("fiveinput");
let buttonFive = document.getElementById("fivebutton");
let alertFive = document.getElementById("alert5");
// let chances = 5;

buttonFive.addEventListener("click", function() {
    boxFive = inputFour.value
    let userInputFive = inputFive.value.trim().toLowerCase();
//      if (userInputFive === inputThree.value) {
//        box6.removeAttribute("hidden");
//     boxSix.innerText = "Congratulation ,You Win";
// }
if ( inputFive.value === inputThree.value) {
   alertFive.setAttribute("hidden" , true);
    boxSix.style.color="green";
boxSix.innerText = "Congratulations , You Win";
            box5.setAttribute("hidden" , true)
               box6.removeAttribute("hidden")
             inputFive.value="";
}
else{
    alertFive.removeAttribute("hidden" , true);
    boxSix.style.color="red";
boxSix.innerText = "Sorry , You Lose! Try Again";
            box5.setAttribute("hidden",true)
               box6.removeAttribute("hidden")
             inputFive.value="";
             inputFive.innerHTML= fiveinput.value;
            //   boxSix.innerText = userInputFive;
            //    boxSix.innerHTML = inputFive.value;
        }
    })

  let box6 = document.getElementById("box6");
let boxSix = document.getElementById("sixbox");
