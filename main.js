
document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let message = document.getElementById("message");

    if (email !== "" && password !== "") {
        message.style.color = "green";
        message.innerHTML = "Login Successful!";
    } else {
        message.style.color = "red";
        message.innerHTML = "Please enter all details.";
    }

});
