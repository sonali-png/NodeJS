function circleArea(rad) {
    return 3.14 * rad * rad;
}
let radius = parseFloat(process.argv[2]);
if(isNaN(radius)) {
    console.error("Invalid radius");
}
 else {
    console.log("Area is ", circleArea(radius));
}
/* Arguments to run File
node      demo3.js    2
argv[0]   argv[1]     args[2]
*/