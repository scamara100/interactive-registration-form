const registrationForm = document.getElementById("registrationForm")
const username = document.getElementById("username")
const email = document.getElementById("email")
const password = document.getElementById("password")
const passwordError = document.getElementById("passwordError")
const confirmPassword = document.getElementById("confirmPassword")
const submitButton = document.getElementById("submitButton")
const usernameError = document.getElementById("usernameError")
const emailError = document.getElementById("emailError")
const confirmPasswordError = document.getElementById("confirmPasswordError")

let userData;

window.addEventListener("DOMContentLoaded", () => {
    const formData = {
        username: username.value.trim(),
        email: email.value,
        password: password.value,
        confirmPassword: confirmPassword.value
    }

    const savedData = localStorage.getItem(userData)

    if (!savedData) return [];

    try {
        return JSON.parse(savedData);
    } catch {
        return []
    }
})

registrationForm.addEventListener('submit', (event) => {
    event.preventDefault() //stop default form submission

    const formData = {
        username: username.value.trim(),
        email: email.value,
        password: password.value,
        confirmPassword: confirmPassword.value
    }

    localStorage.setItem(userData, JSON.stringify(formData));


    //username validity
    if (!username.validity.valid) {
        username.setCustomValidity("Please entre valid username")
        usernameError.textContent = username.validationMessage;
        username.focus();
        return;
    }
    if (!email.validity.valid) {
        email.setCustomValidity("Please enter valid email")
        emailError.textContent = email.validationMessage
        email.focus()
        return;
    }
    if (!password.validity.valid) {
        password.setCustomValidity("Please enter valid password")
        passwordError.textContent = password.validationMessage
        password.focus()
        return;
    }
    if (!confirmPassword.validity.valid) {
        confirmPassword.setCustomValidity("Please enter same password")
        confirmPasswordError.textContent = confirmPassword.validationMessage
        confirmPassword.focus()
        return;
    }
    alert('Form Submitted!');
    clearInputs()

})

username.addEventListener("input", (event) => {
    const userInput = event.target;
    console.log(userInput)
    if (userInput.validity.typeMismatch) {
        userInput.setCustomValidity('Please enter a valid username, for example, Sekouba');
    } else if (userInput.validity.valueMissing) {
        userInput.setCustomValidity('We need your name to contact you!');
    }
    else {
        userInput.setCustomValidity(''); // Clear custom error if valid
    }
    // Display the custom message or clear it
    usernameError.textContent = username.validationMessage;
})

email.addEventListener("input", (event) => {
    const emailInput = event.target;
    console.log(emailInput)
    if (emailInput.validity.typeMismatch) {
        emailInput.setCustomValidity('Please enter a valid email, for example, example@gmail.com');
    } else if (emailInput.validity.valueMissing) {
        emailInput.setCustomValidity('We need your email address to contact you!');
    }
    else {
        emailInput.setCustomValidity(''); // Clear custom error if valid
    }
    // Display the custom message or clear it
    emailError.textContent = email.validationMessage
})

password.addEventListener("input", (event) => {
    const passwordInput = event.target;
    console.log(passwordInput)
    if (passwordInput.validity.typeMismatch) {
        passwordInput.setCustomValidity('Please enter a valid password, for example, must be at least 8 characters long, include an uppercase letter, a lowercase letter, and a number.');
    } else if (passwordInput.validity.valueMissing) {
        passwordInput.setCustomValidity('We need your password to create your acounnt');
    }
    else {
        passwordInput.setCustomValidity(''); // Clear custom error if valid
    }
    // Display the custom message or clear it
    passwordError.textContent = password.validationMessage
})

confirmPassword.addEventListener("input", (event) => {
    const confirmPasswordInput = event.target;

    if (confirmPasswordInput.value !== password.value) {
        confirmPasswordInput.setCustomValidity('Passwords do not match');
    } else if (confirmPasswordInput.validity.valueMissing) {
        confirmPasswordInput.setCustomValidity('Please confirm your password');
    }
    else {
        confirmPasswordInput.setCustomValidity(''); // Clear custom error if valid
    }

    // Display the custom message or clear it
    confirmPasswordError.textContent = confirmPassword.validationMessage
})

// Helpers
function clearInputs() {
    username.value = ""
    email.value = ""
    password.value = ""
    confirmPassword.value = ""
}