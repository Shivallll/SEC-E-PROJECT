document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (document.getElementById("terms").checked) {
    window.location.href = "home.html"; // Redirect to home page
  } else {
    alert("Please agree to the Terms & Conditions.");
  }
});