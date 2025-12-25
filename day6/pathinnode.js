const path = require("path");

console.log(`Current folder:  ${__dirname}`);
const fullPath = path.join(__dirname, "demo.txt");

//in Windows paths are like this  : c:\windows\some folder\some file.txt
//in Linux paths are like this : /home/usr/bin/some file.txt

console.log(`File name from path: ${path.basename(fullPath)}`);
console.log(`Folder name from path: ${path.dirname(fullPath)}`);
console.log(`File extension from path: ${path.extname(fullPath)}`);

/*
.       -> Current folder
..      -> Parent folder
/ or // -> Generally treated as a single slash (folder seperator)
\ or \\ -> same as above
*/

const innerPath = path.join(__dirname, "inner", "inner.txt");
console.log(`Inner Path: ${innerPath}`);
//Absolute path
console.log(`Is inner path absolute: ${path.isAbsolute(innerPath)}`);
//Relative path
const relPath = "inner/inner.txt";
console.log(`Is ${relPath} absolute? ${path.isAbsolute(relPath)}`);

console.log(`Resolving path ${path.resolve(relPath)}`);
console.log(`Resolve . ${path.resolve(".")}`);
console.log(`Resolve .. ${path.resolve("..")}`);
console.log(`Resolve ../.. ${path.resolve("../..")}`);
console.log(`Resolve / ${path.resolve("/")}`);