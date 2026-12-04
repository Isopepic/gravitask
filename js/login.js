/* Author : Norah */
/* Modified by : Ismaël - saves the username (one subject list per user). */

const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

// subit button of login form
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("pwd").value;


    //send info to php
    apiPost(
        "api/login.php",
        {username: username, password: password},

        function(answer) {

            localStorage.setItem("ticket", answer.ticket);
            localStorage.setItem("username", username);
            window.location.href = "orbit.html";


        },

        function(error) {
            loginError.textContent = "Login not valid";
        }
    )
});