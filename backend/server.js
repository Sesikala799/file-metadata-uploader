const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits:{
        fileSize:5 * 1024 * 1024
    }

});

let files = [];

app.post("/upload", upload.single("file"),(req,res)=>{
    const metadata ={
        name: req.file.originalname,
        size: req.file.size,
        type: req.file.mimetype,
        uploadedAt:new Date().toLocaleString()
    };
    files.push(metadata);
res.json({
   message:"File metadata saved",
   metadata 
});
});

app.get("/files",(req, res) => {
    res.json(files);
});

app.listen(5000, () => {
console.log("server running on port 5000");
});
