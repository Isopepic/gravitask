// Author: Ismaël
// Written with an LLM (Claude): this whole file.
// Keeps the login ticket: protects the inner pages and handles Logout.

function currentTicket() {
    return localStorage.getItem('ticket');
}

function forgetTicket(goTo) {
    localStorage.removeItem('ticket');
    window.location.replace(goTo);
}

// Inner pages carry data-private on <body>.
if (document.body.hasAttribute('data-private')) {
    if (!currentTicket()) {
        window.location.replace('login.html');
    } else {
        apiPost('api/events.php', { ticket: currentTicket() }, function () {}, function (error) {
            if (error.message === 'bad ticket') {
                forgetTicket('login.html');
            }
        });
    }
}

document.querySelectorAll('.logout-link').forEach(function (link) {
    link.addEventListener('click', function (event) {
        event.preventDefault();
        function leave() {
            forgetTicket('index.html');
        }
        apiPost('api/logout.php', { ticket: currentTicket() }, leave, leave);
    });
});
