const bells = new Audio("./sounds/bell.wav");

const startBtn = document.querySelector(".btn-start");
const session = document.querySelector(".minutes");
const secondDiv = document.querySelector(".seconds");

let myInterval;
let state = true;

const appTimer = () => {

  // Get minutes from HTML
  const sessionAmount = parseInt(session.textContent);

  // Prevent multiple timers
  if (state) {

    state = false;

    // Convert minutes to seconds
    let totalSeconds = sessionAmount * 60;

    // Function runs every second
    const updateSeconds = () => {

      totalSeconds--;

      // Calculate minutes and seconds
      let minutesLeft = Math.floor(totalSeconds / 60);
      let secondsLeft = totalSeconds % 60;

      // Add leading zero
      if (secondsLeft < 10) {
        secondDiv.textContent = "0" + secondsLeft;
      } else {
        secondDiv.textContent = secondsLeft;
      }

      session.textContent = minutesLeft;

      // Stop timer at 0
      if (minutesLeft === 0 && secondsLeft === 0) {

        bells.play();

        clearInterval(myInterval);

        state = true;
      }
    };

    // Run every 1 second
    myInterval = setInterval(updateSeconds, 1000);

  } else {

    alert("Session has already started.");

  }
};

// Start button click
startBtn.addEventListener("click", appTimer);