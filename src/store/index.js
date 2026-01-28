import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./products.slice"
import cartReducer from "./cart.slice"
import categoryReducer from "./category.slice"
import searchReducer from "./search.slice"
const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    category: categoryReducer,
    search: searchReducer,
  }
})
export default store