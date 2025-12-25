const http = require("http");
const url = require('url');

http.createServer((req, res) => {
    const myURL = url.parse(req.url);
    const query = myURL.search ? myURL.search : "No Data";
    const query2 = myURL.query ? myURL.query : "No Data";

    res.writeHead(200, {"content-type":"text-plain"});
    let combined = query + "\n" + query2;
    res.write(combined);
    res.end();
}).listen(3000, ()=>{
    console.log(`http://localhost:3000`);
})