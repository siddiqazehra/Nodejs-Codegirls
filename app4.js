// IMPORTS
import fs from "fs";
import http from "http";

// FILE NAME
const DATA_FILE = "data.json";

// Load items from file
function loadItems() {
  if (!fs.existsSync(DATA_FILE)) return [];
  const content = fs.readFileSync(DATA_FILE, "utf-8").trim();
  return content ? JSON.parse(content) : [];
}

// Save items to file
function saveItems(items) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(items, null, 2));
}

// Add an item
function addItem(name) {
  if (!name) {
    console.log("❌ Please provide an item name.");
    return;
  }
  const items = loadItems();
  const newItem = { id: Date.now(), name };
  items.push(newItem);
  saveItems(items);
  console.log(`✅ Added: "${name}" (ID: ${newItem.id})`);
}

// List all items
function listItems() {
  const items = loadItems();
  if (items.length === 0) {
    console.log("📭 No items found.");
    return;
  }
  console.log("📋 Items:");
  items.forEach((item) => {
    console.log(`[${item.id}] ${item.name}`);
  });
}

// Delete an item
function deleteItem(id) {
  if (!id) {
    console.log("❌ Provide an ID");
    return;
  }
  const items = loadItems();
  const index = items.findIndex((item) => item.id === Number(id));

  if (index === -1) {
    console.log("❌ Not found");
    return;
  }

  const [removed] = items.splice(index, 1);
  saveItems(items);
  console.log(`🗑️ Deleted: ${removed.name}`);
}

// CLI Commands
const [, , command, argument] = process.argv;

switch (command) {
  case "add":
    addItem(argument);
    break;
  case "list":
    listItems();
    break;
  case "delete":
    deleteItem(argument);
    break;
  default:
    console.log("Use: add | list | delete");
}

// ================= SERVER =================

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host}`);
  const pathname = urlObj.pathname;
  const query = urlObj.searchParams;

  if (pathname === "/form.php") {
    res.writeHead(200, { "Content-Type": "text/plain" });

    const age = Number(query.get("age"));

    if (!age) {
      res.end("Provide age ?age=20");
    } else if (age < 18) {
      res.end("Under 18");
    } else {
      res.end("18 or older");
    }
  } else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});

// ================= INPUT =================

process.stdin.setEncoding("utf-8");

console.log("Enter first number:");
let input = [];

process.stdin.on("data", (data) => {
  input.push(data.trim());

  if (input.length === 1) {
    console.log("Enter second number:");
  } else if (input.length === 2) {
    let num1 = Number(input[0]);
    let num2 = Number(input[1]);

    console.log("Sum is:", num1 + num2);
    process.exit();
  }
});