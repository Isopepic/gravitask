// Author: Ismaël

const shownIds = new Set();

function startCenterWatch() {
    function check() {
        const ticket = localStorage.getItem('ticket');
        apiPost('api/events.php', { ticket: ticket }, function (events) {
            findDue(events, new Date()).forEach(function (event) {
                if (shownIds.has(event.id)) {
                    return;
                }
                shownIds.add(event.id);
                if (event.type == 'happening') {
                    showReminder(event);
                }
                else {
                    showTaskAlert(event);
                }
            });
        }, function (error) {
            console.error(error);
        });
    }

    check(); setInterval(check, 30000);
}

function findDue(events, now) {
    return events.filter(function (event) {
        const deadline = new Date(event.deadline.replace(' ', 'T'));
        if (deadline <= now) return true;
    });
}

function showReminder(event) {
    const div = document.createElement('div');
    div.className = 'popup';
    div.textContent = "Today you have:"+event.name;
    const button = document.createElement('button');
    button.textContent = 'OK';
    button.addEventListener('click', function () {
        div.remove();
    });
    
     div.appendChild(button);
     document.body.appendChild(div);
    
}

function showTaskAlert(event) {
    const div = document.createElement('div');
    div.className = 'popup';
    div.textContent = "Time's up: " + event.name;
    const donebtn = document.createElement('button');
    donebtn.textContent = 'Done!';
    donebtn.addEventListener('click', function () {
        sendResolve(event.id, 'done');
        div.remove();
    })
    const dropitbtn = document.createElement('button');
    dropitbtn.textContent = 'Drop it?';
    dropitbtn.addEventListener('click', function () {
        sendResolve(event.id, 'drop');
        div.remove();
    })
    const date = document.createElement('input');
    date.type = 'date';
    const postponeit = document.createElement('button');
    postponeit.textContent = 'Postpone it?';
    postponeit.addEventListener('click', function () {
        if (date.value == '') {
            date.focus();
            return;
        }
        sendResolve(event.id, 'postpone', date.value);
        div.remove();
    })
    div.append(donebtn, dropitbtn, date, postponeit);
    document.body.appendChild(div);
}

function sendResolve(id, action, newDeadline) {
    const ticket = localStorage.getItem('ticket');
    const data = { ticket:ticket, id:id, action:action };
    if (newDeadline) {
        data.newDeadline = newDeadline;
    }
    apiPost('api/resolve.php', data, function () {
        shownIds.delete(id);
        loadCook();
        apiPost('api/events.php', { ticket: ticket }, function (events) {
            radarEvents = events; refreshRadar();
        } ,
        function (error) {
            console.error(error);
        });
    }, function (error) {
        shownIds.delete(id);
        console.error(error);
    });
}
