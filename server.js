const http = require('http');
const fs = require('fs');
const path = require('path');
const querystring = require('querystring');

const PORT = 3005;

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/') {
        const filePath = path.join(__dirname, 'public', 'index.html');
        fs.readFile(filePath, (err, data) => {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        });
    }

    else if (req.method === 'POST' && req.url === '/submit') {
        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const formData = querystring.parse(body);

            const { name, email, message } = formData;

            if (!name || !email || !message) {
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                return res.end('All fields are required!');
            }

            fs.readFile('messages.json', (err, data) => {
                let messages = [];

                if (!err) {
                    messages = JSON.parse(data);
                }

                messages.push({ name, email, message });

                // Save file
                fs.writeFile('messages.json', JSON.stringify(messages, null, 2), (err) => {
                    if (err) {
                        res.end('Error saving data');
                    } else {
                        res.end('Message saved successfully!');
                    }
                });
            });
        });
    }

    // Display all messages
    else if (req.method === 'GET' && req.url === '/messages') {
        fs.readFile('messages.json', (err, data) => {
            const messages = JSON.parse(data || '[]');

            res.writeHead(200, { 'Content-Type': 'text/html' });

            let output = '<h2>All Messages</h2>';

            messages.forEach(msg => {
                output += `
                    <p>
                        <strong>Name:</strong> ${msg.name}<br>
                        <strong>Email:</strong> ${msg.email}<br>
                        <strong>Message:</strong> ${msg.message}
                    </p>
                    <hr>
                `;
            });

            res.end(output);
        });
    }

    else {
        res.writeHead(404);
        res.end('Page not found');
    }
});

server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});