const API = "http://localhost:3001";

// REGISTER
function register() {
  fetch(API + "/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("rEmail").value,
      password: document.getElementById("rPassword").value
    })
  }).then(() => alert("Registered"));
}

// LOGIN
function login() {
  fetch(API + "/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.text())
  .then(data => {
    if (data === "Success") {
      window.location = "dashboard.html";
    } else {
      alert("Invalid login");
    }
  });
}

// ADD COURSE
function addCourse() {
  fetch(API + "/addCourse", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("courseName").value
    })
  }).then(() => loadCourses());
}

// LOAD COURSES
function loadCourses() {
  fetch(API + "/courses")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("courseList");
      list.innerHTML = "";
      data.forEach(c => {
        list.innerHTML += `<li>${c.name}</li>`;
      });
    });
}

if (window.location.pathname.includes("dashboard")) {
  loadCourses();
}