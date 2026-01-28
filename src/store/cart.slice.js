import { createSlice } from "@reduxjs/toolkit";
const cartSlice = createSlice({
name: "cart",
initialState: {
  items: [],
 totalvalue: 0,
 quantity: 0,
},
  reducers: {
    addtoCart(state, action) {
state.items.push(action.payload.id)
   state.totalvalue += action.payload.price;
    },

    deleteItem(state,action) {
 state.items = state.items.filter(id => id !== action.payload.id);
  state.totalvalue -= action.payload.price;
    },
    addvalue(state, action)
    {
      state.totalvalue += action.payload
    },
   addquantity(state, action) 
   {
    state.quantity += action.payload
   }


  }
})

export const {addtoCart, deleteItem, addvalue, addquantity} = cartSlice.actions;
export default cartSlice.reducer