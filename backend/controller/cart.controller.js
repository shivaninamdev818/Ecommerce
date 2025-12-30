

// add products to user cart

const e = require("express");
const userModel = require("../models/user.model");

const addToCart = async (req, res) => {
    try {
        const { userId, itemId, size } = req.body;   // frontend se userId, product ka itemId aur size aayega

        const userData = await userModel.findById(userId)  // DB se user find kiya
        let cartData = await userData.cartData;            // uska cartData nikala

        // agar user ke cart me wahi product (itemId) already hai
        if (cartData[itemId]) {
            // aur agar us product ke andar wahi size bhi pehle se hai
            if (cartData[itemId][size]) {
                cartData[itemId][size] += 1  // toh us size ki quantity +1 kar do
            } else {
                cartData[itemId][size] = 1   // agar size pehle se nahi tha, toh 1 se shuru karo
            }
        } else {
            // agar product cart me pehle se nahi hai
            cartData[itemId] = {}        // ek naya object bana do
            cartData[itemId][size] = 1   // aur us size ki quantity 1 rakho
        }

        // finally updated cart ko DB me save karo
        await userModel.findByIdAndUpdate(userId, { cartData })

        // response bhej do
        res.json({ success: true, message: "Add to cart", cartData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// update user cart

const updateCart = async (req, res) => {
    try {
        const { userId, itemId, size, quantity } = req.body;
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData;

        cartData[itemId][size] = quantity;
        await userModel.findByIdAndUpdate(userId, { cartData })
        res.json({ success: true, message: "Cart Updated", cartData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

// get user cart data

const getUserCart = async (req, res) => {
    try {
        const { userId } = req.body;
        const userData = await userModel.findById(userId)
        let cartData = await userData.cartData;

        res.json({ success: true, cartData })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: error.message })
    }
}

module.exports = { addToCart, updateCart, getUserCart };