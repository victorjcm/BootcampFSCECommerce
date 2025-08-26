const express = require('express');

const app = express();


app.get('/home', (req,res) =>{
    res.contentType("application/html");
    res.status(200).send('<h1>Hello Node Express</h1>');
});

app.get("/users", (req,res) => {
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
    res.status(200).json(users)
});

const port = 8080;

app.listen(port, () => console.log(`Rodando com Express na prota ${port}!`));