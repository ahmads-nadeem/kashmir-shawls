const {products} = require("../controller/userController");
const express = require("express");
const userRoutes = express.Router();

userRoutes.get('/products', products);

module.exports = { userRoutes };
