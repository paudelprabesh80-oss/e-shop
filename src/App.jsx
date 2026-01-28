import Navbar from "./components/Navbar"
import {  Outlet } from "react-router-dom";

import Server from "./components/Server";

import Footer from "./components/Footer";


function App() {
  

  return (
    <>
      <Server/>
 <Navbar/>
<Outlet />
<Footer/>
  
    
   
    </>
  )
}

export default App
