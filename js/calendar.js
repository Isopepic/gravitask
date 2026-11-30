

/* all html elmts */
const eventPopup = document.getElementById("addEventPage");
const subjectPopup = document.getElementById("addSubjectPage");

const openEventBtn = document.getElementById("openEventBtn");
const openSubjectBtn = document.getElementById("openSubjectBtn");

const closeEventBtn = document.getElementById("closeEventBtn");
const cancelEventBtn = document.getElementById("cancelEventBtn");

const closeSubjectBtn = document.getElementById("closeSubjectBtn");
const cancelSubjectBtn = document.getElementById("cancelSubjectBtn");

const subjects = [];

const subjectForm = document.getElementById("addSubjectForm");
const subjectTitle = document.getElementById("subjectTitle");
const subjectError = document.getElementById("subjectError");

const eventSubject = document.getElementById("eventSubject");

// event buttons
openEventBtn.addEventListener("click", function () {
    eventPopup.hidden = false;
});


closeEventBtn.addEventListener("click", function () {
    eventPopup.hidden = true;
});

cancelEventBtn.addEventListener("click", function () {
    eventPopup.hidden = true;
}); // works now



// subject buttons
openSubjectBtn.addEventListener("click", function () {
    subjectPopup.hidden = false;
});


closeSubjectBtn.addEventListener("click", function () {
    subjectPopup.hidden = true;
});

cancelSubjectBtn.addEventListener("click", function () {
    subjectPopup.hidden = true;
});


/* date validation for events */
const monthField = document.getElementById("months");
const dayField = document.getElementById("dayField");
const yearField = document.getElementById("yearField");

function validateDate(dayInput, monthInput, yearInput) {

    const day = Number(dayInput);
    const month = Number(monthInput);

    const today = new Date();
    today.setHours(0,0,0,0);

    if (!Number.isInteger(month) || month < 1 || month > 12) {
        return null;
    }

    let year = today.getFullYear();

    if (!/^\d{1,2}$/.test(dayInput.trim())) { // check if day valid
        return null;
    }

    if (yearInput.trim() !== "") {
        if (!/^\d{4}$/.test(yearInput.trim())) { //check if yr valid
            return null;
        }
        year = Number(yearInput);
    }

    


    let duedate;

    function makeDueDate(yr) {
        const duedate = new Date(0);
        duedate.setFullYear(yr, month - 1, day);
        duedate.setHours(0,0,0,0);
        return duedate;

    }

    duedate = makeDueDate(year);

    if (yearInput.trim() === "" && duedate < today) { /*if no yr but date is before,
                                                    we assume it's next year */
        year++;
        duedate = makeDueDate(year); //#okay :/
    }

    if (duedate.getFullYear() !== year || duedate.getMonth() !== month - 1 || duedate.getDate() !== day) {
        return null;
    }   

    if (duedate < today) {
        return null;
    }

    return duedate;


}

// end of validate date function

const eventForm = document.getElementById("addEventForm");
const eventError = document.getElementById("eventError");

eventForm.addEventListener("submit", function (event) { 

    const duedate = validateDate(
        dayField.value,
        monthField.value,
        yearField.value
    );

    if (duedate === null) {
        eventError.textContent = "Please enter a valid due date.";
        return;
    }
    // reset error msg
    eventError.textContent = "";


});

function colorChecked() {

    for (const color of document.getElementsByClassName("subject-color")) {
        if (color.checked) {
            return color;
        }
    }
    return null
}

subjectForm.addEventListener("submit", function (event) {

    event.preventDefault();
    const subjectName = subjectTitle.value.trim();

    const selectedColor = colorChecked();

    if (subjects.length >= 6) { //too many subjs
        subjectError.textContent = "You can only add up to 6 subjects.";
        return;
    }

    for (const usedTuple of subjects) {
        if (subjectName === usedTuple.subjectName) {
            subjectError.textContent = "No duplicate subject allowed.";
            return;
        }

    }
    // making the subject tuple
    const newSubject = {
    subjectName: subjectName,
    subjectColor: selectedColor.value
    };

    subjects.push(newSubject);

    //add subject to the add event
    const option = document.createElement("option");

    option.value = subjectName;
    option.textContent = subjectName;

    eventSubject.appendChild(option);

    // reset errors & else
    
   subjectError.textContent = "";
   subjectForm.reset();
   subjectPopup.hidden = true;



});