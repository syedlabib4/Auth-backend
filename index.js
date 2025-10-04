const express = require('express');
const app = express();
require('dotenv').config();
require('./Models/db');
const bodyParser=require("body-parser")
const cors=require("cors")
const AuthRouter=require("./Routes/AuthRouter")
const ProductRouter=require("./Routes/ProductRouter")

const PORT = process.env.PORT || 8080;

// test route
app.get('/ping', (req, res) => {
    res.send("Hello from Backend hehe");
});


app.use(bodyParser.json())
app.use(cors())
app.use("/auth",AuthRouter)
app.use("/products",ProductRouter)


app.listen(PORT, () => {
    console.log("Server is running on Port ${PORT}");
});




