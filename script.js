// ===============================DIGITAL CLOCK===============================
// update the dashboard with the current system time
function updateClock(){
  const clock=document.getElementById("clock");


  if(clock) clock.textContent=new Date().toLocaleTimeString();
}

//call the function
updateClock();

// Repeats the clock update every once second(1000 milliseconds)
setInterval(updateClock, 1000);