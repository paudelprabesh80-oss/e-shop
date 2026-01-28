import { category } from "../container/files";
import ecomerce from "../assets/ecomerce.png";
import { useDispatch } from "react-redux";
import { setvalue } from "../store/category.slice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";




const Hero = () => {

const [data, setdata] = useState("")


const navigate = useNavigate();


const Handlevalue = (data)=>{

setdata(data)

 dispatch(setvalue(data))
navigate("/product")

}






const dispatch = useDispatch()

  return (
<div className="min-h-screen bg-slate-200 px-4 sm:px-6 lg:px-32 py-6">
  <div className="flex flex-col lg:flex-row gap-6 items-start">

    {/* Category */}
    <aside className="w-full lg:w-64 bg-white rounded-xl shadow p-4 flex-shrink-0">
      <h1 className="text-lg font-semibold text-center text-white bg-teal-700 rounded-md py-2 mb-4">
        Category
      </h1>

      <ul className="space-y-2">
        {category.map((item, index) => (
          <li
          value={item}
            key={index}
            className="px-3 py-2 text-sm bg-slate-100 rounded-md 
                       hover:bg-teal-100 hover:text-teal-800 
                       transition cursor-pointer"
                       onClick={()=>
                     
                       Handlevalue(item)
                       }
          >
            {item}
          </li>
        ))}
      </ul>
    </aside>

    {/* Main */}
    <main className="flex-1 bg-white rounded-xl shadow overflow-hidden">
      <img
        src={ecomerce}
        alt="ecommerce"
        className="w-full h-auto max-h-[600px] lg:max-h-[550px] object-cove"
      />
    </main>

  </div>
</div>


  );
};

export default Hero;
