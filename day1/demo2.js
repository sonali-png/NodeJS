
/* Node js has a single thread -> that runs in non-blocking manner
even 1000 requests sent only a single thread handles them.

there is no window / script tag in nodejs
doucument -> window.document, alert prompt
*/
setTimeout(()=> {
    console.log("Hello from node js");
}, 2000);
setTimeout(()=> {
    console.log("Hello");
}, 0);
console.log(process.version);
console.log(process.cwd());//current working directory / current folder