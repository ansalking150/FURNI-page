
let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");

let nameError = document.getElementById("nameError");
let emailError = document.getElementById("emailError");

let successMsg = document.getElementById("successMsg");

function validateName() {

    let value = nameInput.value.trim();

    if (value === "") {
        
        nameError.innerText = "Name is required";
        nameInput.classList.add("is-invalid");
        nameInput.classList.remove("is-valid");
        return false;
    }

    if (value.length < 3) {
        nameError.innerText = "Name must be at least 3 characters";
        nameInput.classList.add("is-invalid");
        nameInput.classList.remove("is-valid");
        return false;
    }

    nameError.innerText = "";
    nameInput.classList.remove("is-invalid");
    nameInput.classList.add("is-valid");

    return true;
}

function validateEmail() {

    let value = emailInput.value.trim();

    if (value === "") {
        emailError.innerText = "Email is required";
        emailInput.classList.add("is-invalid");
        emailInput.classList.remove("is-valid");
        return false;
    }

    if (!value.includes("@") || !value.includes(".")) {
        emailError.innerText = "Enter valid email";
        emailInput.classList.add("is-invalid");
        emailInput.classList.remove("is-valid");
        return false;
    }

    emailError.innerText = "";
    emailInput.classList.remove("is-invalid");
    emailInput.classList.add("is-valid");

    return true;
}


// Live validation
nameInput.addEventListener("input", validateName);
emailInput.addEventListener("input", validateEmail);


// Submit
document.getElementById("submitBtn").addEventListener("click", function (e) {

    e.preventDefault();

    let isNameValid = validateName();
    let isEmailValid = validateEmail();

    if (isNameValid && isEmailValid) {

        successMsg.classList.remove("d-none");

        // reset fields
        nameInput.value = "";
        emailInput.value = "";

        nameInput.classList.remove("is-valid");
        emailInput.classList.remove("is-valid");
    }

});
