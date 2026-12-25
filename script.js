
// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const form = document.getElementById("enquiryForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const courseInput = document.getElementById("course");
const messageInput = document.getElementById("message");
const formMessage = document.getElementById("formMessage");


// =====================================
// 2. FORM SUBMISSION
// =====================================

form.addEventListener("submit", function (event) {

    // Prevent page from refreshing
    event.preventDefault();


    // Get user input values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const course = courseInput.value;
    const message = messageInput.value.trim();


    // =====================================
    // 3. CHECK NAME
    // =====================================

    if (name.length < 2) {
        showMessage("Please enter a valid name.");
        nameInput.focus();
        return;
    }


    // =====================================
    // 4. CHECK EMAIL
    // =====================================

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {
        showMessage("Please enter a valid email address.");
        emailInput.focus();
        return;
    }


    // =====================================
    // 5. CHECK PHONE NUMBER
    // =====================================

    const phonePattern = /^[0-9]{10}$/;

    if (!phonePattern.test(phone)) {
        showMessage("Please enter a valid 10-digit phone number.");
        phoneInput.focus();
        return;
    }


    // =====================================
    // 6. CHECK COURSE
    // =====================================

    if (course === "") {
        showMessage("Please select a course.");
        courseInput.focus();
        return;
    }


    // =====================================
    // 7. CHECK MESSAGE
    // =====================================

    if (message.length < 5) {
        showMessage("Please enter a longer enquiry message.");
        messageInput.focus();
        return;
    }


    // =====================================
    // 8. SUCCESS MESSAGE
    // =====================================

    formMessage.textContent =
        "Thank you, " + name + "! Your enquiry has been submitted successfully.";

    formMessage.style.color = "green";


    // Clear form after successful validation
    form.reset();

});


// =====================================
// 9. REUSABLE MESSAGE FUNCTION
// =====================================

function showMessage(message) {

    formMessage.textContent = message;
    formMessage.style.color = "red";

}
