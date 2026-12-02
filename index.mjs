import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Quote Finder");
});

app.listen(process.env.PORT || 3000, () => {
    console.log("Express server running");
});