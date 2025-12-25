const http = require("http");
const fs = require("fs");
const url = require("url");
const server = http.createServer((req, res) => {
    let filePath = "./public/";
    let contentType = "text/html";

    const parsedUrl = url.parse(req.url, true);
    let query = parsedUrl.query;
    res.writeHead(200, {"Content-Type":contentType});

    console.log(req.url);
    if(req.url == "/" || req.url == "/login") {
        filePath = filePath + "login.html";
    } else if(req.url.includes("/check")) {
        let un = query.un;
        let pw = query.pw;
        if(un == 'admin' && pw == 'admin') {
            filePath = filePath + "welcome.html";
        } else {
            filePath = filePath + "404.html";
        }
    } else if(req.url == "/welcome") {
        filePath = filePath + "welcome.html";
    } else {        
        filePath = filePath + "404.html";
    }
    fs.readFile(filePath, (error, content) => {
        if(error) {
            if(error.code == "ENOENT") {
                filePath = "./public/404.html";
                fs.readFile (filePath, (error, contentError) => {
                    res.writeHead(404, {"Content-Type":contentType});
                    res.end(contentError);
                });
            } else {
                res.writeHead(500);//500 means - internal server error
                res.end("Server Error : " + error.code);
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