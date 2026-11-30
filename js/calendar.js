

/* all html elmts */
const eventPopup = document.getElementById("addEventPage");
const subjectPopup = document.getElementById("addSubjectPage");

const openEventBtn = document.getElementById("openEventBtn");
const openSubjectBtn = document.getElementById("openSubjectBtn");

const closeEventBtn = document.getElementById("closeEventBtn");
const cancelEventBtn = document.getElementById("cancelEventBtn");

const closeSubjectBtn = document.getElementById("closeSubjectBtn");
const cancelSubjectBtn = document.getElementById("cancelSubjectBtn");


// event buttons
openEventBtn.addEventListener("click", function () {
    eventPopup.hidden = false;
});


closeEventBtn.addEventListener("click", function () {
    eventPopup.hidden = true;
});

cancelSubjectBtn.addEventListener("click", function () {
    eventPopup.hidden = true;
});

// subject buttons
openSubjectBtn.addEventListener("click", function () {
    subjectPopup.hidden = false;
});


closeSubjectBtn.addEventListener("click", function () {
    subjectPopup.hidden = true;
});

cancelSubjectBtn.addEventListener("click", function () {
    subjectPopup.hidden = true;
}); // doesnt work???

