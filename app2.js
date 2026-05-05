const http = require('http');
const server = http.createServer((req, res) => {

    const urlObj = new URL(req.url, `http://${req.headers.host}`);

    const pathname = urlObj.pathname;
    const query = urlObj.searchParams;

    if (pathname === "/form.php") {
        res.writeHead(200, { 'Content-Type': 'text/plain' });

        const age = Number(query.get('age'));

        if (!age) {
            res.end('Please provide an age in the URL (e.g., /form.php?age=20)');
        } else if (age < 18) {
            res.end('Under 18');
        } else {
            res.end('18 or older');
        }
    } 
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Page not found');
    }
});

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});