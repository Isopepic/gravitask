/* Author : Norah */
/* Modified by : Mauricio Letort - registration success message before going to login. */

const registerForm = document.getElementById("registerForm");
const passwordMismatch = document.getElementById("passwordMismatch");

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("pwd").value;
    const confirmPassword = document.getElementById("confirmPwd").value;

    if (password != confirmPassword) {
        passwordMismatch.textContent = "Make sure passwords match.";
        return;
    } else {
        passwordMismatch.textContent = "";
    }

    //send info to php
    // the thingy is apiPost(url, data, ok, fail)
    apiPost(
        "api/register.php",
        {username: username, password: password},

        function(answer) {
            localStorage.setItem("ticket", answer.ticket);
            /* Ismaël fix : add account deletion*/
            localStorage.setItem("username", username);
            /* */

            /* Mauricio fix : registration success message */
            passwordMismatch.textContent = "";
            document.getElementById("registerSuccess").textContent = "Registration successful!";

            setTimeout(function() {
                window.location.href = "login.html";
            }, 2000);
            /* */




        },

        function(error) {
            passwordMismatch.textContent = error.message;
        }
    )
});