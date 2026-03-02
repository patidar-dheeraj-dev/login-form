// Toggle between Login and Signup cards
function toggleForm() {
    const loginCard = document.getElementById('loginCard');
    const signupCard = document.getElementById('signupCard');

    loginCard.classList.toggle('d-none');
    signupCard.classList.toggle('d-none');
}

// Basic Form Submission Logic
document.getElementById('signupForm').addEventListener('submit', function (e) {
    const pass = document.getElementById('pass1').value;

    if (pass.length < 6) {
        e.preventDefault();
        alert("Password must be at least 8 characters long!");
    } else {
        alert("Account created successfully! (Demo Only)");
    }
});