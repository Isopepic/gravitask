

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
        duedate = makeDuedate(year);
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
