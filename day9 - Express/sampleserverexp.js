const express = require("express");
const app = express();

app.get("/", (req, res) =>{
    res.send("<h1>Hello World</h1>");
});
app.get("/about",(req, res)=>{
    res.send("<h1>About Page</h1>");
});

//API's return JSON
app.get("/api/users", (req, res) =>{
    const users = [
        {id: 1, name: "Arun Singh", email:"arun@gmail.com"},
        {id: 2, name: "Nidhi Verma", email:"nidhi@example.com"}
    ];
    res.json(users);
});
/* dont use * as per modern format */
app.use((req, res) =>{
    res.status(404).send("<h1>Not found</h1>");
});
//Sample routes
//middleware --> Express.js - is that you can use middleware

//Request --Node.Js ---> Reponse
//request --> Express.js Middleware 1 ---> Express.js Middleware 2.....Node.js Core ----> Response
app.use(express.json());

app.post("/api/users", (req, res) =>{
    const {name, email} = req.body;
    if(!name || !email){
        return res.status(400).json({
            error: "Name and email required"
        });
    }
    res.status(201).json({
        message: "User created"
    })
})
app.listen(3003, () =>{
    console.log("Server running on http://localhost:3003");
})
