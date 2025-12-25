const http = require("http");
const server = http.createServer((req, res) => {
    if(res.url == '/'){
        res.writeHead(200, {"Content-Type": "text/plain"});
        res.end("200-success");
    } else if(req.url == "/notfound") {
        res.writeHead(200, {"Content-Type": "text/plain"});
        res.end("400-Not found");
    } else {
        res.writeHead(400, {"Content-Type": "text/plain"});
        res.end("Bad request - 400");
    }
});
//client sends a request
//a request consists of key value pairs of headers
//and data (also called form data)
//name=Arun , age=45
//ports -> 1000's of ports - every port has a number
server.listen(3000, ()=>{
    console.log("Server running on http://localhost:3000/");
});