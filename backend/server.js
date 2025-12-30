const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const connectCloudinary = require('./config/cloudinary');
const userRouter = require('./routes/user.routes');
const productRouter = require('./routes/product.routes');
const cartRouter = require('./routes/cart.routes');
const orderRouter = require('./routes/order.routes');

require("dotenv").config();
connectCloudinary();

// App Config
const app = express();
const port = 8000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended:true}));

//api
app.use("/api/user",userRouter);
app.use("/api/product",productRouter);
app.use("/api/cart",cartRouter);
app.use("/api/order",orderRouter);

// Routes
app.get("/", (req, res) => {
    res.send("API WORKING")
})

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DataBase connected successfully");
        app.listen(port, () => {
            console.log("Server is running on port " + port);
        });
    })
    .catch((err) => {
        console.error("Error connecting to database:", err);
    });
