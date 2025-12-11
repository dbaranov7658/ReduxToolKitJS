const { pizzaActions } = require('../Pizza/pizzaSlice')

const createSlice = require('@reduxjs/toolkit').createSlice
const initState = {
    burgerBuns: 2000
}

const burgerSlice = createSlice({
    name: 'burger',
    initialState: initState,
    reducers:{
        burger_order: (state) => {
            state.burgerBuns = state.burgerBuns - 2
        }
    },
    extraReducers: (builder) => {
        builder.addCase(pizzaActions.pizza_order, (state) => {
            state.burgerBuns = state.burgerBuns - 2
        })
    }
})
module.exports=burgerSlice.reducer
module.exports.burgerActions=burgerSlice.actions
