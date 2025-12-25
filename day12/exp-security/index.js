const cors = require("cors");
const express = require("express");
const app = express();
const allowed = ["http://myfrontend.com", "http://localhost:3000"];
const helmet = require("helmet");
app.use(cors({
    origin: (origin, callback) =>{
        if(!origin || allowed.includes(origin)){
            callback(null, true);
        }
        else{
            callback(new Error("Not allowed by cors"));
        }
    },
    methods: ["GET", "POST"]
    //PATCH, DELETE, OPTIONS 
}));
app.use(helmet({
    contentSecurityPolicy : {
        defaultSrc : ["'self'"],
        styleSrc : [
            "'self'",
            "'unsafe.inline'",
            "https://cdnjs.com"
        ]
    }, 
    //Always use https 
    hsts : {
        // www.mysite.com
        // www.api.mysite.com
        maxAge : 31536000, // 1 year in seconds
        includeSubDomains : true
    }
}));
app.get("/data", (req, res) =>{
    res.json({message:"CORS OK"});
});

app.listen(4000, () => console.log("Server running on http://localhost:4000"));