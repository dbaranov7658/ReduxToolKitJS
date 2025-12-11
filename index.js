const store = require('./app/store');
const { fetchProducts } = require('./features/Product/productSlice');
const pizzaActions = require('./features/Pizza/pizzaSlice').pizzaActions
const burgerActions = require('./features/Burger/burgerSlice').burgerActions
console.log('Init State', store.getState());
const unsubscribe = store.subscribe(() => {

})
// store.dispatch(pizzaActions.pizza_order())


// store.dispatch(burgerActions.burger_order())

store.dispatch(fetchProducts()).then(() => {
    console.log('Final State', store.getState())
})
unsubscribe()
