import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// EJS setup
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Virtual static path
app.use("/assets", express.static(path.join(__dirname, "public")));

// Route
app.get("/", (req, res) => {
  res.render("index", { title: "My EJS Page", name: "Siddiqa" });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});