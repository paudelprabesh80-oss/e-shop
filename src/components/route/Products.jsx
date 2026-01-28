import { useSelector } from "react-redux";
import Display from "../Display";

const Products = ()=> {

const items = useSelector((state)=>
state.products

)
console.log(items)

  return (
 <div className="bg-slate-200 px-4 sm:px-6 lg:px-32 py-6">
      <h1 className="mb-6 text-blue-950 font-bold text-2xl">
        OUR PRODUCTS
      </h1>
        <div className="flex flex-wrap gap-5 "> 
{
  items.map((item,index)=>
  (
    <Display key={index} item={item}  index={index}/>
  ))
}
</div>
</div>




  )
 
}
 export default Products;