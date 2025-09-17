

// Register.js
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("registerForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // prevent actual form submission

    // Get selected role
    const role = document.querySelector('input[name="role"]:checked');

    if (!role) {
      alert("Please select a role (Retailer or Customer)");
      return;
    }

    // Redirect based on role
    if (role.value === "retailer") {
      window.location.href = "R-Login.html"; // Retailer login
    } else if (role.value === "customer") {
      window.location.href = "C-Login.html"; // Customer login
    }
  });
});
