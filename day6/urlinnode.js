const {URL} = require("url");
//Unifrom resource Location/locator : 
// A standard format was locting any resource anywhere (resource can be file/ page / data etc.

const myURL = new URL("https:example.com:8000/path/page.html?id=1234&status=active&trend=lastest#top");
console.log(myURL);
console.log(myURL.href);
console.log(myURL.hostname);
console.log(myURL.port);
console.log(myURL.pathname);
console.log(myURL.search);
console.log(myURL.hash);

// Managing serach / querystring
console.log(myURL.searchParams.get("id"));
console.log(myURL.searchParams.get("status"));

//Adding search parameters 
myURL.searchParams.append("lang", "en");
console.log(myURL.href);

//loop
myURL.searchParams.forEach((value, key) => console.log(key, "->", value));