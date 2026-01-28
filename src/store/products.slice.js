import { createSlice } from "@reduxjs/toolkit";
const productSlice = createSlice({
name: "products",
initialState: 
  [],

  reducers: {
    addintial(state, action) {
return action.payload
    }

  }


})

export const {addintial} = productSlice.actions;
export default productSlice.reducer