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

            localStorage.setItem("ticket", answer.ticket);
            /* Ismaël fix : add account deletion*/
            localStorage.setItem("username", username);
            /* */
            window.location.href = "orbit.html";


        },

        function(error) {
            loginError.textContent = "Login not valid";
        }
    )
});