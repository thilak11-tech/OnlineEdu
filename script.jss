document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const pass = document.getElementById('pass').value;
    const confirmPass = document.getElementById('confirmPass').value;
    const msg = document.getElementById('msg');

    if (pass !== confirmPass) {
        msg.style.color = "red";
        msg.textContent = "Passwords do not match!";
    } else if (pass.length < 6) {
        msg.style.color = "red";
        msg.textContent = "Password must be at least 6 characters.";
    } else {
        msg.style.color = "green";
        msg.textContent = "Registration Successful, " + name + "!";
        this.reset();
    }
});