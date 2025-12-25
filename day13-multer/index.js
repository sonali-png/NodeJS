const helmet = require("helmet");
const fs = require("fs");
const multer = require("multer");
const {v4 : uuidv4} = require('uuid');
const uploadsDir = './uploads';
const express = require("express");
const path = require("path");
// Recursive true = create all subfolders if needed 
// Ex : ./files/images/uploads -> when recursive is true
if(!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, {recursive : true});
}
const app = express();

app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "connect-src": ["'self'", "http://localhost:3000"],
        "img-src": ["'self'", "data:", "blob:"],
        "script-src": ["'self'", "'unsafe-inline'"],
        "style-src": ["'self'", "'unsafe-inline'"],
      },
    },
  })
);
// Callback for error -> if first parameter is null - no errors
// If first parameter is not null - error
const storage = multer.diskStorage({
    destination : (req, file, cb) => {
        cb(null, "uploads/");
    },
    // Generate multiple unique name for every file upload 
    // GUID or UUID -> Unique identifier
    filename : (req, file, cb) => {
        cb(null , uuidv4() + path.extname(file.originalname));//+"-"+file.originalName
    }
});
const fileFilter = (req, file, cb) => {
    const allowed = {
        "image/jpeg": true,
        "image/png": true,
        "image/gif": true,
        "image/bmp": true,
        "image/webp" :true
    }
    if(allowed[file.mimetype]) {
        cb(null, true);
    } else {
        cb(new Error("Only Images allowed"));
    }
}
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize : 5242880 //5MB max file size
    } 
});
app.use(express.static('public'));

//Alternative simple multer configuration (commented out)
app.use("/uploads", express.static("uploads"));
app.get('/upload-form', (req, res) => {
    res.sendFile(path.join(__dirname, "public/mainform.html"));
});
app.get('/upload-form-multiple', (req, res) => {
    res.sendFile(path.join(__dirname, "public/mainform-multiple.html"));
});
app.post('/uploads/singlefile', upload.single('profilepic'), (req, res) => {
    try {
        if(!req.file) {
            return res.status(400).json({error: 'No file uploaded'});
        }
        res.json({
            message : "File Uploaded successfully",
            file : {
                originalName: req.file.originalname,
                filename: req.file.filename,
                mimeType: req.file.mimetype,
                size: req.file.size,
                path: req.file.path
            } 
        })
    } catch(err) {
        return res.status(500).json({error: err.message});
    }
});
app.post('/uploads/multiplefiles', upload.array('images', 3), (req, res) => {
    if(!req.files || req.files.length === 0) {
        return res.status(400).json({error: 'No files to upload'});
    } else {
        return res.status(200).json({message : "Files Uploaded" });
    }
});
app.listen(3000, function() {
    console.log("Server stated on http://localhost:3000/");
})