async function loadDynamically(){
    try{
        const userModule = await import('./user.mjs');
        const mathModule = await import("./mymath.mjs");

        console.log("Is 5 even: ", mathModule.default.isEven(5));
        console.log(userModule.email);
    }catch(error){
        console.error("Cannot load module: ", error);
    }
}