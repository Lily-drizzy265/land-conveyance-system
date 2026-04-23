console.log("SERVER FILE IS RUNNING");

const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("API WORKING");
});

app.listen(5000, () => {
    console.log("SERVER RUNNING ON PORT 5000");
});