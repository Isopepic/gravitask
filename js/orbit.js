const viewButtons = document.querySelectorAll(".radar-views button");

let currentView = 7;

for (const otherButton of viewButtons) {
    otherButton.classList.remove("active");
}

button.classList.add("active");

document.querySelector('.radar-views button[data-days="7"]').classList.add("active");