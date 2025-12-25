const http = require("http");
const url = require("url");

const server = http.createServer((req, res) =>{
    const pathName = url.parse(req.url).pathname;

    if(pathName =="/" && req.method === "get"){
        res.writeHead(200, {"Content-Type":"text/html"});
        res.end("<h1>Hello World</h1>");
    }
    else{
        res.writeHead(404, {"Content-Type":"text/html"});
        res.end("<h1>Not found</h1>");
    }
});
server.listen(3003, () =>{
    console.log("Server running on http://localhost:3003");
});