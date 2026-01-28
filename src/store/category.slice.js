import { createSlice } from "@reduxjs/toolkit";
const categorySlice = createSlice({
name: "category",
initialState: "",
  

  reducers: {
    setvalue(state, action) {
return action.payload;
    }

  }


})

export const {setvalue} = categorySlice.actions;
export default categorySlice.reducer