import { createSlice } from "@reduxjs/toolkit";
const SearchSlice = createSlice({
name: "search",
initialState: "",
  

  reducers: {
    setstring(state, action) {
return action.payload;
    }

  }


})

export const {setstring} = SearchSlice.actions;
export default SearchSlice.reducer