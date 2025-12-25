const fs = require("fs");
const rStream = fs.createReadStream("events2.js");
rStream.on("data", (chunk)=> {
    console.log("Recieved : ", chunk.length, " bytes");
});
rStream.on("end", () => console.log("Finished reading data"));
rStream.on("error", (err) => {
    console.error("An error occured ", err.message);
});