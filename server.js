const express = require("express");
const fs = require("fs");
const app = express();

app.use(express.json());
app.use(express.static("public"));

// REGISTER
app.post("/register", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json"));
  users.push(req.body);
  fs.writeFileSync("users.json", JSON.stringify(users));
  res.send("Registered");
});

// LOGIN
app.post("/login", (req, res) => {
  const users = JSON.parse(fs.readFileSync("users.json"));
  const user = users.find(u => u.email === req.body.email && u.password === req.body.password);
  res.send(user ? "Success" : "Fail");
});

// ADD COURSE
app.post("/addCourse", (req, res) => {
  const courses = JSON.parse(fs.readFileSync("courses.json"));
  courses.push(req.body);
  fs.writeFileSync("courses.json", JSON.stringify(courses));
  res.send("Course Added");
});

// GET COURSES
app.get("/courses", (req, res) => {
  const courses = JSON.parse(fs.readFileSync("courses.json"));
  res.json(courses);
});

app.listen(3001, () => console.log("LMS running on 3001"));