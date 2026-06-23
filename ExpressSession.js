const express = require("express");
const session = require("express-session");

const app = express();
app.use(express.json());
app.use(session({
  secret: "fhes-key",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 60 * 1000 }, // 1 minute — bonus: auto logout
}));

// auth middleware
function requireLogin(req, res, next) {
  req.session.user ? next() : res.status(401).json({ message: "Please login first." });
}

// visit counter helper
function trackVisit(req, route) {
  if (!req.session.visits) req.session.visits = {};
  req.session.visits[route] = (req.session.visits[route] || 0) + 1;
  return req.session.visits[route];
}

// POST /login
app.post("/login", (req, res) => {
  const { username } = req.body;
  if (!username) return res.status(400).json({ message: "Username required." });
  req.session.user = { username, name: username, role: "student" };
  res.json({ message: `Welcome ${username}! Session expires in 1 minute.` });
});

// GET /profile — protected
app.get("/profile", requireLogin, (req, res) => {
  const visits = trackVisit(req, "profile");
  res.json({ user: req.session.user, profileVisits: visits });
});

// GET /dashboard — protected
app.get("/dashboard", requireLogin, (req, res) => {
  const visits = trackVisit(req, "dashboard");
  res.json({ message: `Welcome to dashboard, ${req.session.user.username}!`, dashboardVisits: visits });
});

// POST /logout
app.post("/logout", requireLogin, (req, res) => {
  req.session.destroy(() => {
    res.clearCookie("connect.sid");
    res.json({ message: "Logged out successfully." });
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
