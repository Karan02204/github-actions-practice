const express = require("express");

const app = express();

app.get("/" , (req , res)=>{
    return res.json({
        message : "App running successfully"
    })
})

app.listen(3000 ,()=>{
    console.log("server running successfully");
})