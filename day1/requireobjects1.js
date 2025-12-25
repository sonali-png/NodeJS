const os = require("os");
console.log("Platform ", os.platform());
console.log("CPU Architectue ", os.arch());

console.log("OS type ", os.type());
console.log("Home folder : ", os.homedir());
console.log("System specified temp folder : ", os.tmpdir());
console.log("Number of cores ", os.cpus().length);
for(let i=0; i<os.cpus().length; i++) {
    console.log("dsgfhsdf");
}