// Change text
function changeText() {
    document.getElementById("text").innerText = "Hello JavaScript!";
  }
  
  // Counter
  let count = 0;
  
  function increment() {
    count++;
    document.getElementById("counter").innerText = count;
  }
  
  // Form validation
  document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();
  
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message");
  
    if (name === "" || email === "") {
      message.innerText = "Please fill out all fields.";
      message.style.color = "red";
    } else {
      message.innerText = "Form submitted successfully!";
      message.style.color = "green";
    }
  });