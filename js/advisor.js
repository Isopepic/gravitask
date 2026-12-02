// Author: Ismaël

function askAdvisor() {
    document.getElementById('advisor-button').disabled = true;
    document.getElementById('advisor-text').textContent = 'Thinking...';
    const ticket = localStorage.getItem('ticket');
    apiPost('api/advisor.php', { ticket: ticket }, function (result) {
        showAdvice(result.advice);
        showWait(result.retryIn);
    }, function () {
        showAdviceError();
    });
}

function showAdvice(text) {
    document.getElementById('advisor-text').textContent = text;
    document.getElementById('advisor-button').disabled = false;
}

let waitTimer = null;

// Says when a new question will get a new answer, and clears itself then.
function showWait(seconds) {
    const note = document.getElementById('advisor-wait');
    const next = new Date(Date.now() + seconds * 1000);
    note.textContent = 'You can ask a new question at ' + next.toLocaleTimeString() + '.';
    clearTimeout(waitTimer);
    waitTimer = setTimeout(function () {
        note.textContent = '';
    }, seconds * 1000);
}

function showAdviceError() {
    document.getElementById('advisor-text').textContent = "oops, looks like I'm cooked just like you ! try again in a minute !";
    document.getElementById('advisor-button').disabled = false;
}

document.getElementById('advisor-button').addEventListener('click', askAdvisor);
