const express = require("express");
const {body, validationResult, checkSchema  } = require("express-validator");
const path = require("path");
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());


const productSchema = {
        name: {
            notEmpty: {
                errorMessage: "Product Name is required"
            },
            isLength: {
                options: { min: 2, max: 100 },
                errorMessage: "Product Name must have at least 2 to 100 letters"
            }
        },
        quantity: {
            isInt: {
                options: { min: 1 },
                errorMessage: "Invalid quantity"
            }
        },
        color : {
            notEmpty : {
                errorMessage : "Color is required"
            }
        },
        desc : {
            notEmpty : {
                errorMessage : "Descrition is required"
            }, 
            isLength : {
                options : {min: 10, max: 100},
                errorMessage : "Description must have at least 10 to 100 characters." 
            }
        }
};

app.route("/add-product")
    .get((req, res) => {
        res.sendFile(path.join(__dirname, "public", "product_add.html"));
    })
    .post(checkSchema(productSchema), (req, res) => {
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