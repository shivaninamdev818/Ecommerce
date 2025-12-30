const express = require('express');
const { getUserCart, addToCart, updateCart } = require('../controller/cart.controller');
const authUser = require('../middileware/auth');

const cartRouter=express.Router();

cartRouter.post('/get',authUser,getUserCart);
cartRouter.post('/add',authUser,addToCart);
cartRouter.post('/update',authUser,updateCart);

module.exports=cartRouter;