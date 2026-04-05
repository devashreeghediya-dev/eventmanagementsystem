console.log("JS loaded");

// SHOW
function show(id){
    document.querySelectorAll(".card").forEach(div=>{
        div.classList.add("hidden");
    });
    document.getElementById(id).classList.remove("hidden");
}

// REGISTER
function register(){
    let user = {
        name: regName.value,
        email: regEmail.value,
        pass: regPass.value
    };
    localStorage.setItem("user", JSON.stringify(user));
    alert("Registered Successfully!");
    show("login");
}

// LOGIN
function login(){
    let user = JSON.parse(localStorage.getItem("user"));

    if(user && user.email === logEmail.value && user.pass === logPass.value){
        alert("Welcome " + user.name);
        show("dashboard");
        loadEvents();
        showWelcome();
        updateCounts();
        localStorage.setItem("currentUser", user.name); // FIXED
    } else {
        alert("Invalid login");
    }
}

// ADD EVENT
function addEvent(){
    let event = {
        name: eventName.value,
        date: eventDate.value,
        time: eventTime.value,
        venue: eventVenue.value,
        desc: eventDesc.value,
        students: []
    };

    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.push(event);

    localStorage.setItem("events", JSON.stringify(events));

    alert("Event Added Successfully!");
    loadEvents();
    updateCounts();
}

// LOAD EVENTS
function loadEvents(){
    let events = JSON.parse(localStorage.getItem("events")) || [];
    let container = document.getElementById("events");

    container.innerHTML = "";

    events.forEach((e,index)=>{
        let div = document.createElement("div");
        div.className = "event";

        div.innerHTML = `
            <h3>${e.name}</h3>
            <p>${e.date} | ${e.time}</p>
            <p>${e.venue}</p>

            <button onclick="openEvent(${index})">
                Register Students
            </button>
        `;

        container.appendChild(div);
    });
}

let currentEventIndex = null;

// OPEN EVENT
function openEvent(index){
    currentEventIndex = index;

    let events = JSON.parse(localStorage.getItem("events"));
    let event = events[index];

    document.getElementById("eventTitle").innerText =
        "Register for " + event.name;

    show("eventRegisterPage");

    loadStudents();
}

// REGISTER STUDENT
function registerStudent(){
    let name = document.getElementById("studentName").value;
    let email = document.getElementById("studentEmail").value;
    let mobile = document.getElementById("studentMobile").value;
    let semester = document.getElementById("studentSemester").value;
    let enroll = document.getElementById("studentEnroll").value;
    let age = document.getElementById("studentAge").value;

    let events = JSON.parse(localStorage.getItem("events"));

    if(!events[currentEventIndex].students){
        events[currentEventIndex].students = [];
    }

    events[currentEventIndex].students.push({
        name: name,
        email: email,
        mobile: mobile,
        semester: semester,
        enrollment: enroll,
        age: age
    });

    localStorage.setItem("events", JSON.stringify(events));

    alert("Student Registered Successfully!");

    document.getElementById("studentName").value = "";
    document.getElementById("studentEmail").value = "";
    document.getElementById("studentMobile").value = "";
    document.getElementById("studentSemester").value = "";
    document.getElementById("studentEnroll").value = "";
    document.getElementById("studentAge").value = "";

    loadStudents();
    updateCounts();
}

// LOAD STUDENTS
function loadStudents(){
    if(currentEventIndex === null) return; // FIX

    let events = JSON.parse(localStorage.getItem("events"));
    let students = events[currentEventIndex].students || [];

    let container = document.getElementById("studentList");
    container.innerHTML = "";

    students.forEach(s=>{
        let row = document.createElement("tr");

row.innerHTML = `
    <td>${s.name}</td>
    <td>${s.email}</td>
    <td>${s.mobile}</td>
    <td>${s.semester}</td>
    <td>${s.enrollment}</td>
    <td>${s.age}</td>
`;

container.appendChild(row);
        div.className = "event";

        div.innerHTML = `
            <p><b>Name:</b> ${s.name}</p>
            <p><b>Email:</b> ${s.email}</p>
            <p><b>Mobile:</b> ${s.mobile || ""}</p>
            <p><b>Semester:</b> ${s.semester || ""}</p>
            <p><b>Enrollment:</b> ${s.enrollment || ""}</p>
            <p><b>Age:</b> ${s.age || ""}</p>
        `;

        container.appendChild(div);
    });
}

// BACK
function backToDashboard(){
    show("dashboard");
    loadEvents();
}

// ON LOAD
window.onload = function(){
    loadEvents();
    updateCounts();
    showWelcome();
}

// ALL STUDENTS
function showAllStudents(){
    show("allStudentsPage");

    let events = JSON.parse(localStorage.getItem("events")) || [];
    let container = document.getElementById("allStudents");

    container.innerHTML = "";

    let count = 0;

    events.forEach(e=>{
        if(e.students){
            e.students.forEach(s=>{
                let div = document.createElement("div");
                div.className = "event";

                div.innerHTML = `<p>${s.name} (${e.name})</p>`;
                container.appendChild(div);

                count++;
            });
        }
    });

    container.innerHTML += `<h3>Total Students: ${count}</h3>`;
}

// EVENT COUNT
function showEventCount(){
    show("eventCountPage");

    let events = JSON.parse(localStorage.getItem("events")) || [];
    document.getElementById("eventCount").innerText = events.length;
}

// UPDATE COUNTS
function updateCounts(){
    let events = JSON.parse(localStorage.getItem("events")) || [];

    document.getElementById("eventCount").innerText = events.length;

    let studentCount = 0;

    events.forEach(e=>{
        if(e.students){
            studentCount += e.students.length;
        }
    });

    document.getElementById("studentCount").innerText = studentCount;
}

// WELCOME
function showWelcome(){
    let user = localStorage.getItem("currentUser");

    if(user){
        document.getElementById("welcomeUser").innerText =
            "Welcome 👋 " + user;
    }
}

// LOGOUT
function logout(){
    localStorage.removeItem("currentUser");
    show("login");
}

// DELETE EVENT
function deleteEvent(index){
    let events = JSON.parse(localStorage.getItem("events")) || [];
    events.splice(index, 1);
    localStorage.setItem("events", JSON.stringify(events));
    loadEvents();
}

// SEARCH
function searchEvents(){
    let input = document.getElementById("searchEvent").value.toLowerCase();
    let events = document.getElementsByClassName("event");

    for(let i=0; i<events.length; i++){
        let text = events[i].innerText.toLowerCase();
        events[i].style.display = text.includes(input) ? "block" : "none";
    }
}
function payNow(){
    let confirmPay = confirm("Pay ₹100 for event registration?");

    if(confirmPay){
        registerStudent();
        alert("Payment Successful 💳");
    } else {
        alert("Payment Cancelled");
    }
}