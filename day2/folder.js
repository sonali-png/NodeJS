const fs = require("fs");
fs.mkdir("somefolder", (err) => {
    if(err) throw err; 
    console.log("Folder created");
});
fs.readdir(".", (err, files) => {
    if (err) throw err; 
    console.log("Files : " , files);
});

fs.rmdir("somefolder", (err) =>{
    if(err) throw err;
    console.log("Folder removed");
});

fs.stat("day2/tabledata.txt", (err, stats) =>{
    if(err) throw err;
    console.log("Is a file:" , stats.isFile());
    console.log("Is a folder: ", stats.isDirectory());
    console.log("File size: ", stats.size);
});