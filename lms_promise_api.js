const express = require("express");
const app = express();
app.use(express.json());

// Routes (REST API) 

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || password.length < 6) return res.status(401).json({ message: "Invalid credentials" });
  res.json({ token: "abc123token", user: { id: "U01", name: "Siddiqa", email } });
});

app.get("/api/user/profile", (req, res) => {
  res.json({ name: "Siddiqa", role: "Student", enrolled: 5, completed: 3 });
});

app.get("/api/courses", (req, res) => {
  res.json([
    { id: "C001", title: "JavaScript Essentials" },
    { id: "C002", title: "Node.js & REST APIs" },
    { id: "C003", title: "React Fundamentals" },
  ]);
});

app.get("/api/courses/:id", (req, res) => {
  res.json({ id: req.params.id, title: "JavaScript Essentials", modules: ["Variables", "Functions", "Promises"] });
});

app.post("/api/certificates/generate", (req, res) => {
  res.status(201).json({ certificateId: "CERT-XYZ99", student: "Siddiqa", course: "JavaScript Essentials", score: 94 });
});

//  Server Start 
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
  runLMS();
});

//  Promise Functions 
const http = require("http");

function apiCall(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "localhost",
      port: 3000,
      path,
      method,
      headers: { "Content-Type": "application/json" },
    };
    const req = http.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve(JSON.parse(data)));
    });
    req.on("error", reject);
    if (body) req.write(JSON.stringify(body));
    req.end();
  });
}

function loginUser(email, password) {
  return apiCall("POST", "/api/auth/login", { email, password })
    .then((res) => { console.log("Login:", res.user.name); return res; });
}

function getProfile(token) {
  return apiCall("GET", "/api/user/profile")
    .then((res) => { console.log("Profile:", res.name, "| Role:", res.role); return res; });
}

function getCourses(token) {
  return apiCall("GET", "/api/courses")
    .then((res) => { console.log("Courses:", res.map((c) => c.title)); return res; });
}

function getCourseDetails(token, courseId) {
  return apiCall("GET", `/api/courses/${courseId}`)
    .then((res) => { console.log("Course Detail:", res.title, "| Modules:", res.modules.length); return res; });
}

function generateCertificate(token, courseId) {
  return apiCall("POST", "/api/certificates/generate", { courseId })
    .then((res) => { console.log("Certificate ID:", res.certificateId, "| Score:", res.score + "%"); return res; });
}

//  Promise Chain 
function runLMS() {
  let token = "";
  loginUser("siddiqa@learnflow.io", "pass1234")
    .then((res) => { token = res.token; return getProfile(token); })
    .then(() => getCourses(token))
    .then((courses) => getCourseDetails(token, courses[0].id))
    .then((detail) => generateCertificate(token, detail.id))
    .then(() => { console.log("All done! Server still running..."); })
    .catch((err) => console.log("Error:", err.message));
}