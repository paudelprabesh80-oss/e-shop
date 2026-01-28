
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import './index.css'
import App from './App.jsx'
import Home from "./components/route/Home.jsx";


import store from "./store/index.js";
import { Provider } from "react-redux";
import Cart from "./components/route/Cart.jsx"

import Products from "./components/route/Products.jsx";
import Search from "./components/route/search.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App/>,
    children: [
      {
        index: true,
        element: <Home/>
      },
      {
        path: "product",
        element: <Products/>
      },
      {
        path: "search",
        element: <Search/>
      },
     
      {
        path: "cart",
        element: <Cart/>
      }
    ]



  }
])



ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
    <RouterProvider router={router}  />
    </Provider>
  </React.StrictMode>,
)
