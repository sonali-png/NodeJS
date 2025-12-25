const express = require("express");
const {body, validationResult } = require("express-validator");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

app.route("/register")
    .get((req, res) => {
        res.sendFile(path.join(__dirname, "public", "register.html"));
    })
    .post([
        body("name")
        .trim().notEmpty()
        .withMessage("Name is required")
        .isLength({min:2, max:100})
        .withMessage("Name must have atleast 2 to 100 letters"),
        body("email").isEmail().withMessage("Invalid Email"),
        body("age").isInt({min:1}).withMessage("Invalid Age")
    ], (req, res) => {
        let errors = validationResult(req);
        //if error exists
        if(!errors.isEmpty()) {
            return res.status(400).json({errors : errors.array()})
        }
        //in app you would insert this to db and then return 
        res.json(req.body);
    });

    app.listen(3000, () => {
        console.log("Server started on port 3000 : http://localhost:3000")
    })