const viewButtons = document.querySelectorAll(".radar-views button");
const ticket = sessionStorage.getItem("ticket");

let currentView = 7;

function refreshRadar() {
    document.querySelectorAll(".task-dot").forEach(function (dot) {
        dot.remove();
    });

    radarEvents.forEach(function(task, index) {
        displayDot(task, index);
    })
}

for (const button of viewButtons) {
    button.addEventListener("click", function () {
        currentView = Number(button.dataset.days);
        refreshRadar();

        for (const otherButton of viewButtons) {
            otherButton.classList.remove("active");
        }

        button.classList.add("active");
    });
}

document.querySelector('.radar-views button[data-days="7"]').classList.add("active");

const radar = document.getElementById("radar");

// will delete later
const testEvents = [
    { name: "Math homework", deadline: "2026-12-01", weight: 2, color: "#BFA299" },
    { name: "COMP 307 project", deadline: "2026-12-03", weight: 5, color: "#624583" },
    { name: "Study for exam", deadline: "2026-12-06", weight: 3, color: "#747A73" },
    { name: "Final essay", deadline: "2026-12-12", weight: 4, color: "#8A6164" }
];

let radarEvents = [];

function daysUntil(deadline) {
    const today = new Date();
    today.setHours(0,0,0,0);

    const duedate = new Date(deadline.slice(0,10) + "T00:00:00");

    const millisecondsDiff = duedate - today;
    const daysDiff = millisecondsDiff / (1000 * 60 * 60 * 24);
    return Math.round(daysDiff);
}

function displayDot(task, index) {
    const dot = document.createElement("div");
    dot.className = "task-dot";
    dot.style.backgroundColor = task.color || "#BFA299";
    dot.style.width = (10 + task.weight * 5) + "px";
    dot.style.height = dot.style.width;
    
    const taskinfo = document.createElement("span");
    taskinfo.className = "task-info";

    taskinfo.textContent = task.name + " | Due: " + prettyDatePrint(task.deadline) + " | Weight: " + task.weight;
    dot.append(taskinfo);

    radar.appendChild(dot);

    const daysLeft = daysUntil(task.deadline);

    //position
    let distance;
    

        if (daysLeft <= 0) {
            distance = 7;
        } else {
            distance = Math.max(9, Math.min(daysLeft / currentView, 1) * 49);
        }
    
    const angle = index * 137.5 * Math.PI / 180;

    const x = 50 + distance * Math.cos(angle);
    const y = 50 + distance * Math.sin(angle);

    dot.style.left = x + "%";
    dot.style.top = y + "%";
};

apiPost(
    "api/events.php",
    { ticket: ticket },

    function(answer) {
        console.log("Events for PHP: ", answer);
        radarEvents = answer;
        refreshRadar();
    },

    function(error) {
        console.error("Could not load events:", error.message);
    }

)



// remove later
function addTestEvent() {
    apiPost(
        "api/event_add.php",
        {
            ticket: ticket,
            type: "task",
            name: "Test Math Exam",
            description: "Testing database connection",
            deadline: "2026-12-10 23:59:00",
            weight: 5
        },

        function(answer) {
            console.log("Event saved!", answer);
        },

        function(error) {
            console.error("Could not save event:", error.message);
        }
    );
}