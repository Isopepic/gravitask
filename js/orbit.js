/* Author : Norah */
/* Modified by : Mauricio Letort - click a satellite to keep its card open
   (marked "Mauricio fix" below).*/
/* Modified by : Ismaël
   - dot placement using orbitmath.js, written with an LLM (Claude)
   - ticket read from localStorage, one subject list per user */

const viewButtons = document.querySelectorAll(".radar-views button");
const ticket = localStorage.getItem("ticket");
const subjects = JSON.parse(localStorage.getItem("subjects_" + localStorage.getItem("username")) || "[]");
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
    const subject = JSON.parse(localStorage.getItem("subjects_" + localStorage.getItem("username")) || "[]").find(s => s.subjectName === task.section);
    const colors = ["#BFA299", "#747A73", "#8A6164", "#B6AE91", "#71675D", "#624583"];
    
    dot.style.backgroundColor = subject
    ? colors[Number(subject.subjectColor) - 1]
    : "#BFA299";
    //  
    dot.style.width = sizeFor(task.weight, task.deadline) + "px"; // orbitmath.js
    dot.style.height = dot.style.width;
    
    const taskinfo = document.createElement("span");
    taskinfo.className = "task-info";

    taskinfo.textContent = task.name + " | Due: " + task.deadline.slice(0,10) + " | Weight: " + task.weight;
    dot.append(taskinfo);
    /* Mauricio fix : click a satellite to open its card */
    dot.addEventListener("click", function () {
        dot.classList.toggle("open");
    });
    /* */
    radar.appendChild(dot);

    // Position from orbitmath.js.
    // each view button has its own scale in shared/bands.json
    const scale = bands.scales[[1, 7, 60, 180].indexOf(currentView)];
    // radiusFor gives 0 to 450, the radar goes from the middle (0%) to the edge (49%)
    const distance = Math.max(radiusFor(task.deadline, new Date(), scale) / 450 * 49, 7);
    const point = polarToXY(distance, angleFor(task.id));

    const x = 50 + point.x;
    const y = 50 + point.y;

    dot.style.left = x + "%";
    dot.style.top = y + "%";
};

// the scales must be loaded before the dots can be drawn
loadBands().then(function () {
apiPost(
    "api/events.php",
    { ticket: ticket },

    function(answer) {
        radarEvents = answer;
        refreshRadar();
    },

    function(error) {
        console.error("Could not load events:", error.message);
    }

);
});
