const http = require('http');

const port = 8080;

const server = http.createServer((req,res) => {
    if (req.url == '/home'){
        res.writeHead(200, {"Content-Type" : "text/html"})
        res.end('<h1> home page</h1>')
    }
    if (req.url == '/users'){
        const users = [
            {
                name: "Jane Doe",
                email: "RatJane@police.com",
            },
            {
                name: "Anby",
                email: "Soldier0@bunny.com",
            },
        ];
        
    res.writeHead(200, {"Content-Type" : "application/json"})
    res.end(JSON.stringify(users));
    }
});

server.listen(port,() => console.log(`Rodando na porta localhost:${port}/home`))