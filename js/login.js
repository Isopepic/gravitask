/* Author : Norah */

const loginForm = document.getElementById("loginForm");
const loginError = document.getElementById("loginError");

loginForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("pwd").value;


    //send info to php
    // the thingy is apiPost(url, data, ok, fail)
    apiPost(
        "api/login.php",
        {username: username, password: password},

        function(answer) {

            sessionStorage.setItem("ticket", answer.ticket);
            window.location.href = "orbit.html";


        },

        function(error) {
            loginError.textContent = "Login not valid";
        }
    )
});