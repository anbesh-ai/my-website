const button = document.getElementById("greetBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";
  message.textContent = greeting + "! Welcome to my website.";
  console.log("Button clicked at hour:", hour);
});
 

