const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// TEST ROUTE
app.get("/", (req, res) => {
    res.send("Server Running");
});


// PROJECT ROUTE
app.get("/projects", (req, res) => {

    db.query("SELECT * FROM projects", (err, result) => {

        if (err) {
            console.log(err);
            res.send(err);
        } else {
            res.send(result);
        }

    });

});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});