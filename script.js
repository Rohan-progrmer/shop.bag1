// let hr = document.getElementById('hour');
// let min = document.getElementById('min');
// let sec = document.getElementById('sec');

// function displayTime(){
//     let date = new Date();

//     // Getting hour, mins, secs from date
//     let hh = date.getHours();
//     let mm = date.getMinutes();
//     let ss = date.getSeconds();

//     let hRotation = 30*hh + mm/2;
//     let mRotation = 6*mm;
//     let sRotation = 6*ss;

//     hr.style.transform = rotate(${hhRotation}deg);
//     min.style.transform = rotate(${mRotation}deg);
//     sec.style.transform = rotate(${sRotation}deg);


// }

// setInterval(displayTime, 1000);




// Get DOM elements
const hourHand = document.getElementById('hour');
const minuteHand = document.getElementById('min');
const secondHand = document.getElementById('sec');

// Function to display time
function displayTime() {
  // Get current date and time
  const date = new Date();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  // Calculate rotation angles
  const hourRotation = 30 * hours + minutes / 2;
  const minuteRotation = 6 * minutes;
  const secondRotation = 6 * seconds;

  // Update hand positions
  hourHand.style.transform = `rotate(${hourRotation}deg)`;
  minuteHand.style.transform = `rotate(${minuteRotation}deg)`;
  secondHand.style.transform = `rotate(${secondRotation}deg)`;
}

// Update clock every second
setInterval(displayTime, 1000)