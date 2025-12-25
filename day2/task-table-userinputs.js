const fs = require("fs");
const readline = require("readline");
const rl = readline.createInterface({
    input : process.stdin,
    output: process.stdout
});
let ans, num = 0;
rl.question("Enter a number : ", (answer)=>{
    num = parseInt(answer);
    fs.writeFileSync("tabledata.txt", "", (err, data) => {
        console.log("created");
    });
    for(let i =1;i<10;i++) {
        ans = num * i;
        fs.appendFileSync("tabledata.txt", `\n${num} x ${i} = ${ans}`)
    }
    
    rl.close();
});
