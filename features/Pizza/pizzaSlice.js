const createSlice = require('@reduxjs/toolkit').createSlice
const initState = {
    pizzaBase: 1000
}
const pizzaSlice = createSlice({
    name: 'pizza',
    initialState: initState,
    reducers:{
        pizza_order: (state) => {
            state.pizzaBase--
        }
    }
})
module.exports=pizzaSlice.reducer
module.exports.pizzaActions=pizzaSlice.actions
