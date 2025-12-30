const express = require('express');
const { addProduct, removeProduct, singleProduct, listProducts } = require('../controller/product.controller');
const multer = require('multer');
const path = require('path');
const adminAuth = require('../middileware/adminAuth');

const productRouter = express.Router();

const storage = multer.diskStorage({
     filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname)
    }
})

const upload=multer({storage:storage});

productRouter.post("/add",adminAuth,upload.fields([{name:"image1",maxCount:1},{name:"image2",maxCount:1},{name:"image3",maxCount:1},{name:"image4",maxCount:1}]), addProduct);
productRouter.post("/remove",adminAuth,removeProduct);
productRouter.post("/single", singleProduct);
productRouter.get("/list", listProducts);

module.exports = productRouter;
