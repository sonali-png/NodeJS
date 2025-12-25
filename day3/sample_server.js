const http = require("http");
const server = http.createServer((req, res) => {
    res.writeHead(200, {"Content-Type": "text/plain"});
    //200 Means ok
    res.write("Request Method: " + req.method + "\n");
    res.write("URL: " + req.url + "\n");
    res.write("Headers: " + JSON.stringify(req.headers, null, 4));
    res.end("Hello, world");
});
//client sends a request
//a request consists of key value pairs of headers
//and data (also called form data)
//name=Arun , age=45
//ports -> 1000's of ports - every port has a number
server.listen(3000, ()=>{
    console.log("Server running on http://localhost:3000/");
});