const fs = require("fs");
fs.readFile("demo.txt", "utf8", (err, data) => {
    if(err) {
        console.log("Error reading file : ", err);
        return;
    }
    console.log("File content ", data);
});
fs.writeFile("example.txt", "Hello world", (err) => {
    if(err) throw err;
    console.log("File written successfully");
});
fs.appendFile("example.txt", "Hello world", (err) => {
    if(err) throw err;
    console.log("File appended successfully");
});
fs.unlink("example.txt", (err) => {
    if(err) throw err;
    console.log("File deleted"); 
});