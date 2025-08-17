const express = require('express');
const productRouter = express.Router();
const {requestInterceptor, checkSessions} = require('./../middelware/interceptor')
//controllers
const {getProductList} = require('./../controllers/product_controllers')


//middleware
// userRouter.use(checkSessions);
// userRouter.use(requestInterceptor);

productRouter.get("/productList", getProductList);


module.exports = productRouter ;