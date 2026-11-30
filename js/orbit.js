const viewButtons = document.querySelectorAll(".radar-views button");

let currentView = 7;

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
    { title: "Math homework", daysLeft: 1, weight: 2, color: "#BFA299" },
    { title: "COMP 307 project", daysLeft: 3, weight: 5, color: "#624583" },
    { title: "Study for exam", daysLeft: 6, weight: 3, color: "#747A73" },
    { title: "Final essay", daysLeft: 12, weight: 4, color: "#8A6164" }
];

function displayDot(task, index) {
    const dot = document.createElement("div");
    dot.className = "task-dot";
    dot.style.backgroundColor = task.color;
    dot.style.width = (10 + task.weight * 5) + "px";
    dot.style.height = dot.style.width;
    
    const taskinfo = document.createElement("span");
    taskinfo.className = "task-info";
    taskinfo.textContent = task.title + " | Weight: " + task.weight;
    dot.append(taskinfo);

    radar.appendChild(dot);

    //position
    const distance = Math.min(task.daysLeft / currentView, 1) * 49;
    const angle = index * 137.5 * Math.PI / 180;

    const x = 50 + distance * Math.cos(angle);
    const y = 50 + distance * Math.sin(angle);

    dot.style.left = x + "%";
    dot.style.top = y + "%";
};

refreshRadar();

function refreshRadar() {
    document.querySelectorAll(".task-dot").forEach(function (dot) {
        dot.remove();
    });

    testEvents.forEach(function(task, index) {
        displayDot(task, index);
    })
}

