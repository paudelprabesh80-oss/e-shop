import { useState } from "react";
import { GiCrossedBones } from "react-icons/gi";
import { addtoCart } from "../store/cart.slice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";



const FullSearch = ({ item }) => {
  const [clicked, setClicked] = useState(false);
const navigate = useNavigate();

  const dispatch = useDispatch();
  return (
    <>
    
      <div
        className="bg-white w-full sm:w-[48%] lg:w-[23%] 
                   p-3 rounded-2xl shadow hover:shadow-lg 
                   transition relative cursor-pointer"
        onClick={() => setClicked(true)}
      >
        <img
          src={item.thumbnail}
          alt={item.title}
          className="w-full h-40 object-contain mx-auto"
        />

        <h2 className="text-gray-900 font-semibold text-sm mb-2 line-clamp-2">
          {item.title}
        </h2>

        <p className="text-gray-600 text-xs mb-3 line-clamp-3">
          {item.description}
        </p>

        <p className="text-teal-700 font-bold mb-3">${item.price}</p>

        <div className="absolute right-2 top-3">
          <span className="px-3 py-1 text-xs bg-teal-100 rounded-full">
            {item.category}
          </span>
        </div>
      </div>

     
      {clicked && (
        <div className="fixed inset-0 z-50 bg-black/40 
                        flex items-center justify-center px-4">
          
          <div className="bg-slate-400 rounded-xl shadow-lg 
                          w-full max-w-md p-5 relative">

          
            <button
              onClick={() => setClicked(false)}
              className="absolute top-3 right-3 text-xl"
            >
              <GiCrossedBones />
            </button>

            {/* IMAGE */}
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-32 h-40 object-contain mx-auto mb-4"
            />

            <div className="flex flex-col gap-2 text-center">
              <h2 className="font-semibold text-sm">{item.title}</h2>

              <p className="text-xs text-gray-600">
                {item.description}
              </p>

              <p className="font-bold text-teal-700">
                ${item.price}
              </p>

              <button className="bg-green-400 py-2 rounded-2xl 
                                 hover:bg-teal-500 transition"
                                 
                                 onClick={()=>
                                 (
dispatch(addtoCart({id:item.id, price:item.price})),

navigate("/cart"),
window.scrollTo(0, 0)
                                 )


                                 }
                                 
                                 >
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default FullSearch;
