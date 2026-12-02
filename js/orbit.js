const viewButtons = document.querySelectorAll(".radar-views button");
const ticket = localStorage.getItem("ticket");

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
    //color
    const subject = JSON.parse(localStorage.getItem("subjects") || "[]").find(s => s.subjectName === task.section);
    const colors = ["#BFA299", "#747A73", "#8A6164", "#B6AE91", "#71675D", "#624583"];
    
    dot.style.backgroundColor = subject
    ? colors[Number(subject.subjectColor) - 1]
    : "#BFA299";
    //  
    dot.style.width = (10 + task.weight * 5) + "px";
    dot.style.height = dot.style.width;
    
    const taskinfo = document.createElement("span");
    taskinfo.className = "task-info";

    taskinfo.textContent = task.name + " | Due: " + task.deadline.slice(0,10) + " | Weight: " + task.weight;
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

