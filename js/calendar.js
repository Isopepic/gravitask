/* Author : Norah */


/* all html elmts */
const eventPopup = document.getElementById("addEventPage");
const subjectPopup = document.getElementById("addSubjectPage");

const openEventBtn = document.getElementById("openEventBtn");
const openSubjectBtn = document.getElementById("openSubjectBtn");

const closeEventBtn = document.getElementById("closeEventBtn");
const cancelEventBtn = document.getElementById("cancelEventBtn");

const closeSubjectBtn = document.getElementById("closeSubjectBtn");
const cancelSubjectBtn = document.getElementById("cancelSubjectBtn");

const subjects = JSON.parse(localStorage.getItem("subjects") || "[]");
const events = [];

const subjectForm = document.getElementById("addSubjectForm");
const subjectTitle = document.getElementById("subjectTitle");
const subjectError = document.getElementById("subjectError");


const eventSubject = document.getElementById("eventSubject");

const weeksContainer = document.getElementById("weeksContainer");

// event buttons
openEventBtn.addEventListener("click", function () {
    eventPopup.hidden = false;
});


closeEventBtn.addEventListener("click", function () {
    eventPopup.hidden = true;
});

cancelEventBtn.addEventListener("click", function () {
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
    event.preventDefault();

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

    const newEvent = {
        title: document.getElementById("eventTitle").value,
        deadline: duedate,
        subject: eventSubject.value,
        weight: Number(document.getElementById("eventWeight").value)
    };


    const deadline = duedate.toLocaleDateString("en-CA") + " 23:59:00";
    apiPost (
        "api/event_add.php",
        {
            ticket: localStorage.getItem("ticket"),
            type: "task",
            name: newEvent.title,
            description: "",
            section: newEvent.subject,
            deadline: deadline,
            weight: newEvent.weight
        },

        function(answer) {
            newEvent.id = answer.id;
            events.push(newEvent);
            displayEvent(newEvent);

            eventForm.reset();
            eventPopup.hidden = true;
        },

        function(error) {
            eventError.textContent = error.message;
        }

    );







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
    localStorage.setItem("subjects", JSON.stringify(subjects));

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

// schedule visual look

function getSunday(date) {
    const sunday = new Date(date);
    const dayOfWeek = sunday.getDay();
    sunday.setDate(sunday.getDate() - dayOfWeek); //the date of this wek's sunday
    sunday.setHours(0,0,0,0);
    return sunday;

}

function addDays(date, numOfDays) {
    const endDate = new Date(date);
    endDate.setDate(endDate.getDate() + numOfDays);
    return endDate;
}
function generateWeeks() {

    const weekNames = []
    const firstSunday = getSunday(new Date());

    for (let i=0; i<8; i++) {
        if (i===0) {
            weekNames.push("This Week");
        } else if (i===1) {
            weekNames.push("Next Week");
        } else {
            weekNames.push("In " + i + " weeks");
        }

        const startDate = addDays(firstSunday, i*7);
        const endDate = addDays(startDate, 6);

        // show it on page
        const column = document.createElement("section");
        column.className = "week-column";

        const headingTxt = document.createElement("h2");
        headingTxt.textContent = weekNames[i];

        const dateRange = document.createElement("p");
        dateRange.className = "week-dates";
        dateRange.textContent = prettyDatePrint(startDate) + " - " + prettyDatePrint(endDate);

        column.appendChild(headingTxt);
        column.appendChild(dateRange); 
        weeksContainer.appendChild(column);


    }
}

function prettyDatePrint(date) {
    let dupDate = new Date(date);
    let prettyDate = "";

    switch(date.getMonth()) {
        case 0: 
            prettyDate+="Jan";
            break;
        
        case 1:
            prettyDate+="Feb";
            break;
        case 2: 
            prettyDate+="Mar";
            break;
        
        case 3:
            prettyDate+="Apr";
            break;
        case 4: 
            prettyDate+="May";
            break;
        
        case 5:
            prettyDate+="Jun";
            break;
        case 6: 
            prettyDate+="Jul";
            break;
        
        case 7:
            prettyDate+="Aug";
            break;
        case 8: 
            prettyDate+="Sep";
            break;
        
        case 9:
            prettyDate+="Oct";
            break;
        case 10: 
            prettyDate+="Nov";
            break;
        
        case 11:
            prettyDate+="Dec";
            break;
        
    }

    prettyDate+=" " + dupDate.getDate();
    return prettyDate;
}

function findEventWeek(deadline) {
    const firstSunday = getSunday(new Date());

    for (let i = 0; i < 8; i++) {
        const start = addDays(firstSunday, i * 7);
        const end = addDays(start, 7);

        if (deadline >= start && deadline < end) {
            return i;
        }
    }

    return -1;
}

function displayEvent(eventData) {

    const weekIndex = findEventWeek(eventData.deadline);

    if (weekIndex === -1) return;

    /* what i want 

    <div class="subject-line">
        <span class="subject-dot"></span>
        <span>COMP 307</span>
    </div>

    <section class="week-column">
        <div class="event-card"> 
            <h3>Title of Event</h3>
            <p>Due --deadline--</p>
        </div>
    </section>
    */

    const columns = document.getElementsByClassName("week-column");
    const correctColumn = columns[weekIndex];

    const card = document.createElement("div");
    card.className = "event-card";

    const weightColors = ["#76A77B", "#7A9CC6", "#E5C45C", "#CB7B50", "#C66B6B" ]
    
    card.style.borderColor = weightColors[eventData.weight - 1];

    const chosenSubject = subjects.find(function (subject) {
        return subject.subjectName === eventData.subject;
    });

    const subjectColors = ["#BFA299",  "#747A73",  "#8A6164",  "#B6AE91",  "#71675D", "#624583"];
    
   let dotColor;

    if (chosenSubject) {
        const colorIndex = Number(chosenSubject.subjectColor) - 1;
        dotColor = subjectColors[colorIndex];
    } else {
        dotColor = "#71675D"; //rsndom other color
    }

    const dot = document.createElement("span");
    dot.className="subject-dot";
    dot.style.backgroundColor = dotColor;

    const subjectLine = document.createElement("div");
    subjectLine.className = "subject-line";

    const subjectName = document.createElement("span");
    subjectName.textContent = eventData.subject;

    const title = document.createElement("p");
    title.textContent = eventData.title;

    const deadline = document.createElement("p");
    deadline.textContent = "Due " + prettyDatePrint(eventData.deadline);

    
    subjectLine.append(dot);
    subjectLine.append(subjectName);

    correctColumn.appendChild(card);
    card.appendChild(subjectLine);
    card.appendChild(title);
    card.appendChild(deadline);

    // Delete button: written with an LLM (Claude).
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", function () {
        apiPost("api/event_delete.php", { ticket: localStorage.getItem("ticket"), id: eventData.id },
            function () {
                card.remove();
            },
            function (error) {
                console.error(error.message);
            }
        );
    });
    card.appendChild(deleteBtn);
}


generateWeeks();
// Loading saved events: written with an LLM (Claude).
apiPost("api/events.php", { ticket: localStorage.getItem("ticket") },
    function (saved) {
        saved.forEach(function (row) {
            const oldEvent = {
                id: row.id,
                title: row.name,
                subject: row.section,
                weight: Math.min(Number(row.weight), 5),
                deadline: new Date(row.deadline.replace(" ", "T"))
            };
            events.push(oldEvent);
            displayEvent(oldEvent);
        });
    },
    function (error) {
        console.error(error.message);
    }
);
