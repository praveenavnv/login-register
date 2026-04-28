// REGISTER FUNCTION
function registerUser() {
  const email = document.getElementById("reg-email").value;
  const password = document.getElementById("reg-password").value;
  const msg = document.getElementById("msg");

  if (!email || !password) {
    if (msg) msg.textContent = "Please fill all fields!";
    return;
  }

  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  if (msg) {
    msg.textContent = "Registered successfully!";
    msg.style.color = "green";
  }

  console.log("User registered:", email);
}


// LOGIN FUNCTION
function loginUser() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const storedEmail = localStorage.getItem("userEmail");
  const storedPassword = localStorage.getItem("userPassword");

  if (!email || !password) {
    alert("Please fill all fields!");
    return;
  }

  if (email === storedEmail && password === storedPassword) {
    alert("Login successful!");
    window.location.href = "home.html"; // optional
  } else {
    alert("Invalid email or password!");
  }
}
document.querySelector(".input-google").addEventListener("click", function () {
  alert("Google Sign-In is a demo button right now");
});