const express=require('express');
const { allOrders, updateStatus, placeOrder, placeOrderStripe, placeOrderRazorpay, userOrders, verifyStripe, verifyRazorpay } = require('../controller/order.controller');
const authUser = require('../middileware/auth');
const adminAuth = require('../middileware/adminAuth');
const orderRouter=express.Router();

//admin features
orderRouter.post("/list",adminAuth,allOrders)
orderRouter.post("/status",adminAuth,updateStatus)

//payment gateway features
orderRouter.post("/place",authUser,placeOrder)
orderRouter.post("/stripe",authUser,placeOrderStripe)
orderRouter.post("/razorpay",authUser,placeOrderRazorpay)

//user features
orderRouter.post("/userorders",authUser,userOrders)

//verify stripe payment
orderRouter.post("/verifyStripe",authUser,verifyStripe)
orderRouter.post("/verifyRazorpay",authUser,verifyRazorpay)


module.exports=orderRouter;