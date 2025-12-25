const http = require("http");
const fs = require("fs");
const url = require("url");
const server = http.createServer((req, res) => {
    let filePath = "./public/";
    let contentType = "text/html";

    const parsedUrl = url.parse(req.url, true);
    let query = parsedUrl.query;

    console.log(req.url);
    if(req.url == "/" || req.url == "index") {
        filePath = filePath + "index.html";
    } else if(req.url == "/about") {
        filePath = filePath + "about.html";
    } else if(req.url == "/add") {
        filePath = filePath + "add.html";
    } else if(req.url == "/calculate") {
        contentType = "text/plain";
        const num1 = parseFloat(query.num1);
        const num2 = parseFloat(query.num2);
        res.writeHead(200, {"Content-Type" : contentType});
        if(isNaN(num1) || isNaN(num2)) {
            res.end("Please enter valid numbers");
        } else {
            const sum =num1 + num2;
            res.end("Answer is "+sum);
        }
    } else {
        filePath = filePath + "404.html";
    }
    fs.readFile(filePath, (error, content) => {
        if(error) {
            if(error.code == "ENOENT") {
                filePath = "./public/404.html";
                fs.readFile(filePath, (err, contentError) => {
                    res.writeHead(404, {"Content-Type":contentType});
                    res.end(contentError);
                });
            } else {
                res.writeHead(500);//500 means - internal server error
                res.end("Server Error : " + err.code);
            }
        } else {
            res.writeHead(200, {"Content-Type":contentType});
            res.end(content);
        }
    });
});
server.listen(3000, ()=> {
    console.log("Server running on http://localhost:3000");
});