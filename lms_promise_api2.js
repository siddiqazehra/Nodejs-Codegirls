const express = require("express");
const http = require("http");
const app = express();
app.use(express.json());

//  Variables 
const PORT = 3000;
const BASE_URL = "localhost";
const USER = { id: "U01", name: "Siddiqa", email: "siddiqa@learnflow.io" };
const COURSES = [
  { id: "C001", title: "JavaScript Essentials" },
  { id: "C002", title: "Node.js & REST APIs" },
  { id: "C003", title: "React Fundamentals" },
];
const CERTIFICATE = { certificateId: "CERT-XYZ99", student: USER.name, course: COURSES[0].title, score: 94 };

//  Token Variable 
let token = "";

//  Routes (REST API) 

app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (!email || password.length < 6) return res.status(401).json({ message: "Invalid credentials" });
  res.json({ token: "abc123token", user: USER });
});

app.get("/api/user/profile", (req, res) => {
  res.json({ name: USER.name, role: "Student", enrolled: 5, completed: 3 });
});

app.get("/api/courses", (req, res) => {
  res.json(COURSES);
});

app.get("/api/courses/:id", (req, res) => {
  const course = COURSES.find((c) => c.id === req.params.id);
  res.json({ ...course, modules: ["Variables", "Functions", "Promises"] });
});

app.post("/api/certificates/generate", (req, res) => {
  res.status(201).json(CERTIFICATE);
});

//  Server Start 
app.listen(PORT, () => {
  console.log(`Server running on http://${BASE_URL}:${PORT}\n`);
  runLMS();
});

//  Helper: API Call 
function apiCall(method, path, body = null) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: BASE_URL,
      port: PORT,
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

//  Async/Await Functions 

async function loginUser(email, password) {
  const res = await apiCall("POST", "/api/auth/login", { email, password });
  console.log("Login:", res.user.name);
  return res;
}

async function getProfile() {
  const res = await apiCall("GET", "/api/user/profile");
  console.log("Profile:", res.name, "| Role:", res.role);
  return res;
}

async function getCourses() {
  const res = await apiCall("GET", "/api/courses");
  console.log("Courses:", res.map((c) => c.title));
  return res;
}

async function getCourseDetails(courseId) {
  const res = await apiCall("GET", `/api/courses/${courseId}`);
  console.log("Course Detail:", res.title, "| Modules:", res.modules.length);
  return res;
}

async function generateCertificate(courseId) {
  const res = await apiCall("POST", "/api/certificates/generate", { courseId });
  console.log("Certificate ID:", res.certificateId, "| Score:", res.score + "%");
  return res;
}

//  Main Function (Async/Await) 
async function runLMS() {
  try {
    const login   = await loginUser(USER.email, "pass1234");
    token         = login.token;

    await getProfile();
    const courses = await getCourses();
    const detail  = await getCourseDetails(courses[0].id);
    await generateCertificate(detail.id);

    console.log("All done! Server still running...");
  } catch (err) {
    console.log("Error:", err.message);
  }
}
