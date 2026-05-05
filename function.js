const fs = require("fs");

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
    console.log("❌ Please provide an item name. Usage: node app.js add <name>");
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
    console.log(`  [${item.id}] ${item.name}`);
  });
}

// Delete an item by ID
function deleteItem(id) {
  if (!id) {
    console.log("❌ Please provide an item ID. Usage: node app.js delete <id>");
    return;
  }
  const items = loadItems();
  const index = items.findIndex((item) => item.id === Number(id));
  if (index === -1) {
    console.log(`❌ No item found with ID: ${id}`);
    return;
  }
  const [removed] = items.splice(index, 1);
  saveItems(items);
  console.log(`🗑️  Deleted: "${removed.name}" (ID: ${removed.id})`);
}

// Show help
function showHelp() {
  console.log(`
Usage: node app.js <command> [argument]

Commands:
  add <name>    Add a new item
  list          List all items
  delete        Delete an item by its ID
  help          Show this help message

Examples:
  node app.js add "Buy groceries"
  node app.js list
  node app.js delete 1713000000000
  `);
}

// Main — parse process.argv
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
  case "help":
  default:
    showHelp();
}
