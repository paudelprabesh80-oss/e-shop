import { FaSearch } from "react-icons/fa";
import { RiShoppingBag2Fill } from "react-icons/ri";
import { FiLogIn } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setstring } from "../store/search.slice";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const Navbar = () => {

const searchQuery = useSelector(state => state.search);
  const navigate = useNavigate()
  const dispatch = useDispatch();
  return (
    <section className="bg-blue-800 w-full h-28 sm:h-48 md:h-20 lg:h-28">
      <div className="flex pt-2 items-center gap-4  px-4 sm:px-6 md:px-10 lg:px-40 lg:gap-9" >

        {/* Logo */}
        <div className="text-white font-bold text-2xl whitespace-nowrap
        cursor-pointer
        "
        onClick={()=>
          navigate("/")
        }
        
        >
          e-Shop
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-full">
          <input
            type="text"
            value={searchQuery}
            placeholder="Search for products..."
            className="w-full rounded-md p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
onChange={(e)=>

  dispatch(setstring(e.target.value))
}

  onKeyDown={(e) => {
    if (e.key === "Enter") {
      navigate("/search");
     
    }
  }}

          />
          <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
         <Link to="/cart" className="text-white text-2xl cursor-pointer">
         <RiShoppingBag2Fill/>
         </Link> 


          <FiLogIn className="text-white text-2xl cursor-pointer" />
        </div>

      </div>

      <div className="flex  justify-center items-center space-x-8 py-8 lg:py-7 text-white">

<Link to= "/" className="hover:underline">Home</Link>
    
        
<Link to="/product" className="hover:underline">Product</Link>

 <Link to="/about" className="hover:underline">About</Link> 
      </div>
    </section>
  );
};

export default Navbar;
