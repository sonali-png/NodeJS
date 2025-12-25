const express = require("express");
const {MongoClient, ObjectId } = require("mongodb");
const app =express();
app.use(express.json());

const url = "mongodb://localhost:27017/";
const dbName = "ecommerce";
const colName = "products";
const client = new MongoClient(url);

var db, collection;
async function connectDB() {
    try{
        await client.connect();
        db = client.db(dbName);
        collection = db.collection(colName);
    } catch(error) {
        console.log(error);
    }
}

app.get("/products", async(req, res) => {
    try {
        const products = await collection.find({}).toArray();
        res.json({ success: true, count: products.length, data: products});
    } catch (error) {
        res.status(500).json({ success : false, error: error.message});
    }
});

app.get("/products/:id", async(req, res) => {
    let id = Number(req.params.id);
    try {
        const product = await collection.find({ _id: id }).toArray();
        if(product) {
            res.json({ success: true, data: product});
        } else {
            res.status(404).json({ success: false, message: "Product not found"});
        }
    } catch (error) {
        res.status(500).json({ success : false, error: "Product not found"});
    }
});
// process.on("unhandledRejection", err => console.error("Unhandled : ", err));
// process.on("unhandledException", err => console.error("Unhandled : ", err));
app.listen(3000, async ()=> {
    await connectDB();
    console.log("Server running on http://localhost:3000");
});