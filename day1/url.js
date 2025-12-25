const {URL} = require("url");
const myUrl = new URL("https://www.example.com:3000/path/product?name=Node&Version=23#start");
console.log("Full URL: ", myUrl.href);
console.log("Protocol: ", myUrl.protocol);
console.log("Host: ", myUrl.host);

console.log("Host name : ", myUrl.hostname);
console.log("port: ", myUrl.port);
console.log("path name: ", myUrl.pathname);
console.log("Search : ", myUrl.search);
console.log("Hash: ", myUrl.hash);

console.log("Name parameter: ", myUrl.searchParams.get("name"));
for(let [key, val] of myUrl.searchParams) {
    console.log(`${key} = ${val}`);
}
myUrl.searchParams.set("name", "React");
console.log("UPDATED URL : ", myUrl.toString());
myUrl.pathname = 'other/path';
console.log("Updated URL :", myUrl.toString());
myUrl.searchParams.append("username", "Arun");
console.log("Updated URL : ", myUrl.toString());
myUrl.searchParams.delete("username");
console.log("updated url : ", myUrl.toString());