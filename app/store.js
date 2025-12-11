
const configureStore = require("@reduxjs/toolkit").configureStore;
const pizzaReducer = require('../features/Pizza/pizzaSlice')
const burgerReducer = require('../features/Burger/burgerSlice')
const productReducer = require('../features/Product/productSlice')
const reduxLogger = require("redux-logger")
const logger = reduxLogger.createLogger()

const store = configureStore({
    reducer: {
        pizza: pizzaReducer,
        burger: burgerReducer,
        products: productReducer
    },
    middleware: (getDefaultMiidleWare) => getDefaultMiidleWare().concat
    (logger)

})
module.exports = store;