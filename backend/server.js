const http = require('http');

function logger(req, res, next) {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
}

const server = http.createServer((req, res) => {

    // Middleware
    logger(req, res, () => {

        // Route handling
        if (req.url === '/home' && req.method === 'GET') {
            res.writeHead(200, {
                'Content-Type': 'text/plain'
            });

            res.end('Hello World\n');
            return;
        }

        res.writeHead(404, {
            'Content-Type': 'text/plain'
        });

        res.end('Not Found\n');
    });

});

server.listen(8080, '0.0.0.0', () => {
    console.log('Backend listening on port 8080');
});