/* ===========================
      ADMIN LOGIN
=========================== */

let adminEmail = "sharshada1317@gmail.com";
let adminPassword = "harshada@123";

function loginAdmin() {
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (email === adminEmail && pass === adminPassword) {
        window.location.href = "dashboard.html";
    } else {
        document.getElementById("errorMsg").innerText = "Invalid Email or Password!";
    }
}


/* ===========================
       ART & CRAFT EVENTS
=========================== */

let events = [
    {
        name: "Clay Modeling Workshop",
        date: "05 Feb 2025",
        desc: "Learn simple clay shapes."
    },
    {
        name: "Origami Art Session",
        date: "10 Feb 2025",
        desc: "Make creative paper models."
    },
    {
        name: "Fabric Painting Class",
        date: "15 Feb 2025",
        desc: "Learn easy fabric color patterns."
    }
];


/* ===========================
      LOAD EVENTS
=========================== */

function loadEvents() {
    let container = document.getElementById("eventList");
    container.innerHTML = "";

    events.forEach((event, index) => {
        container.innerHTML += `
            <div class="event-row">
                <strong>${event.name}</strong>
                <p><b>Date:</b> ${event.date}</p>
                <p>${event.desc}</p>

                <button class="btn update-btn" onclick="updateEvent(${index})">Update</button>
                <button class="btn delete-btn" onclick="deleteEvent(${index})">Delete</button>
            </div>
        `;
    });
}


/* ===========================
     SHOW ADD EVENT FORM
=========================== */

function showAddForm() {
    document.getElementById("addForm").classList.toggle("hidden");
}


/* ===========================
          ADD EVENT
=========================== */

function addEvent() {
    let name = document.getElementById("newEventName").value.trim();
    let date = document.getElementById("newEventDate").value.trim();
    let desc = document.getElementById("newEventDesc").value.trim();

    if (!name || !date || !desc) {
        alert("Please fill all fields!");
        return;
    }

    events.push({ name, date, desc });

    document.getElementById("newEventName").value = "";
    document.getElementById("newEventDate").value = "";
    document.getElementById("newEventDesc").value = "";

    loadEvents();
}


/* ===========================
         UPDATE EVENT
=========================== */

function updateEvent(index) {
    let newName = prompt("Enter new event name:", events[index].name);
    let newDate = prompt("Enter new event date:", events[index].date);
    let newDesc = prompt("Enter new description:", events[index].desc);

    if (newName && newDate && newDesc) {
        events[index].name = newName;
        events[index].date = newDate;
        events[index].desc = newDesc;
        loadEvents();
    }
}


/* ===========================
         DELETE EVENT
=========================== */

function deleteEvent(index) {
    if (confirm("Are you sure you want to delete this event?")) {
        events.splice(index, 1);
        loadEvents();
    }
}
