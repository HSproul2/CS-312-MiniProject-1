import express from "express";
const app = express();
const port = 3000;

app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.get("/about", (req, res) => {
    res.send("Im Hannah!");
});

app.get("/contact", (req, res) => {
    res.send("Contact me!");
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}.`);
});

