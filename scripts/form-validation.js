/* Zachary Stair October 6, 2025 */ 
function checkMissing() {
    const requiredFields = document.querySelectorAll('[required]');
    let isMissing = false; 
    requiredFields.forEach(field => {
        if (field.ariaValueMax.trim() === '') {
            isMissing = true;
        }
    });
    const errorMessageSpan = document.getElementById('error-message');
    if (isMissing) {
        errorMessageSpan.textContent = 'Please fill out all required fields.';
    } else {
        errorMessageSpan.textContent = ''; 
    }
    return !isMissing;
}
const form = document.querySelector('form'); 
form.addEventListener('submit', (event) => {
    const requiredInputs = document.querySelectorAll('.required'); 
    const isMissing = checkMissing(requiredInputs);
    if (isMissing) {
        event.preventDefault(); 
    }
});
function validateEmail(email) {
    if (email.length >= 8) {
        return true;
    } else {
        return false;
    }
}
if (emailIsInvalid) {
    emailInput.classList.add('invalid-field');
} else {
    emailInput.classList.remove('invalid-field');
}
const emailInput = document.getElementById('email-field')
if (emailIsValid(emailInput.value)) {
    emailInput.classList.remove('invalid-email')
}
function handleSubmit() {
    checkMissing();
    validateEmail();
}
function validateForm() {
    let isMissing = checkMissing();
    let isValidEmail = validateEmail();
    if (isMissing || !isValidEmail) {
        alert("This submissions form is blocked due to fields that are incomplete or invalid.");
        return false;
    } else {
        alert('the form has been successfully submitted.')
        return true;
    }
}
document.getElementById('submitBtn').addEventListener('click', validateFormandSubmit);
<p>The prupose of the check missing fucntion is to locate and identify any values that are missing in the dataset.</p>;
<p>The purpsoe of the validate email function is to verify that an email address is real and active.</p>;
<p>The purpose of the handle submit function is to intercept and manage browser behavior of form submission.</p>;
<p>The purpose of the vlaidate form function is to check if any user inputs are coreect, or complete before a form is submitted.</p>