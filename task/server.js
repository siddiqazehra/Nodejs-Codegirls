const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));

const filePath = path.join(__dirname, 'messages.json');

// HTML Form 
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Contact Form</title>
            <style>
                body { font-family: Arial; max-width: 500px; margin: 50px auto; }
                input, textarea { width: 100%; padding: 8px; margin: 8px 0; }
                button { background: blue; color: white; padding: 10px 20px; border: none; cursor: pointer; }
                .error { color: red; }
                .success { color: green; }
            </style>
        </head>
        <body>
            <h2>Send us a Message</h2>
            <form action="/submit" method="POST">
                <input type="text"  name="name"    placeholder="Full Name"     required><br>
                <input type="email" name="email"   placeholder="Email"         required><br>
                <textarea           name="message" placeholder="Your Message"  required></textarea><br>
                <button type="submit">Submit</button>
            </form>
            <br>
            <a href="/messages"> View All Messages</a>
        </body>
        </html>
    `);
});

//  Handle Form Submission
app.post('/submit', (req, res) => {
    const { name, email, message } = req.body;

    // Validate empty fields
    if (!name || !email || !message) {
        return res.status(400).send(`
            <p style="color:red;"> Saare fields bharna zaroori hai!</p>
            <a href="/">← Wapas Jao</a>
        `);
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).send(`
            <p style="color:red;"> Valid email address daalo!</p>
            <a href="/">← Wapas Jao</a>
        `);
    }

    // Read existing data
    fs.readFile(filePath, 'utf8', (err, data) => {
        let allMessages = [];

        try {
            if (!err && data) allMessages = JSON.parse(data);
        } catch (e) {
            allMessages = [];
        }

        // Add new message
        allMessages.push({ name, email, message, date: new Date() });

        // Save back to file
        fs.writeFile(filePath, JSON.stringify(allMessages, null, 2), (err) => {
            if (err) return res.status(500).send(" File save karne mein error aaya.");
            res.send(`
                <p style="color:green;"> Message save ho gaya!</p>
                <a href="/">← New Message</a> | 
                <a href="/messages"> View All Messages</a>
            `);
        });
    });
});

//  Display All Messages HTML Page
app.get('/messages', (req, res) => {
    fs.readFile(filePath, 'utf8', (err, data) => {
        let messages = [];

        try {
            if (!err && data) messages = JSON.parse(data);
        } catch (e) {
            messages = [];
        }

        if (messages.length === 0) {
            return res.send(`
                <h2> All Messages</h2>
                <p>Abhi tak koi message nahi hai.</p>
                <a href="/">← Wapas Jao</a>
            `);
        }

        //  HTML display with styling
        const messageList = messages.map((msg, i) => `
            <div style="border:1px solid #ccc; padding:15px; margin:10px 0; border-radius:8px;">
                <h3>#${i + 1} — ${msg.name}</h3>
                <p>📧 <b>Email:</b> ${msg.email}</p>
                <p>💬 <b>Message:</b> ${msg.message}</p>
                <p>📅 <b>Date:</b> ${new Date(msg.date).toLocaleString()}</p>
            </div>
        `).join('');

        res.send(`
            <!DOCTYPE html>
            <html>
            <head><title>All Messages</title></head>
            <body style="font-family:Arial; max-width:600px; margin:50px auto;">
                <h2> All Messages (${messages.length} total)</h2>
                ${messageList}
                <br>
                <a href="/">← New Message</a>
            </body>
            </html>
        `);
    });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));