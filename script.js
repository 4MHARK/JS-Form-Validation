document.querySelectorAll("input").forEach(input => {
  input.addEventListener("input", validateFields);
});

document.getElementById("registrationForm").addEventListener("submit", function (event) {
    event.preventDefault();
    if (validateFields()) {
        alert(`Registration successful!\nWelcome, ${document.getElementById("fullName").value}!`);
    } else {
        alert("Please correct the errors before submitting.");
    }
});

function validateFields() {
    let valid = true;
    clearErrors();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const age = Number(document.getElementById("age").value);

    // --- Full Name ---
    const nameParts = fullName.split(" ").filter(word => word !== "");
    if (nameParts.length < 2) {
        showError("nameError", "Please enter your full name (at least 2 words).");
        valid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        showError("emailError", "Please enter a valid email address.");
        valid = false;
    }

    const passPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;
    if (!passPattern.test(password)) {
        showError("passwordError", "Password must be at least 8 chars, include 1 uppercase, 1 number, and 1 special character.");
        valid = false;
    }

    if (confirmPassword !== password) {
        showError("confirmError", "Passwords do not match.");
        valid = false;
    }

    if (isNaN(age) || age < 18) {
        showError("ageError", "You must be 18 years or older.");
        valid = false;
    }

    return valid;
}

function clearErrors() {
    const errors = document.querySelectorAll(".error");
    errors.forEach(err => err.textContent = "");
}
function showError(id, message) {
    document.getElementById(id).textContent = message;
}
