import { MdDeleteForever } from "react-icons/md";
import { deleteItem } from "../store/cart.slice";
import { useDispatch } from "react-redux";
import { useState } from "react";
import { addvalue } from "../store/cart.slice";
import { addquantity } from "../store/cart.slice";

const CartDisplay = ({ item })=>
{


 const [total, settotal] = useState(item.price)

const [count, setcount] = useState(1)




const handleplus = ()=>
{
setcount(prev => 
 {
    const newCount = prev + 1;
    settotal(newCount * item.price);   
    return newCount;
  }
)



dispatch(addvalue(+item.price))
dispatch(addquantity(+1))

}

const handleminus = ()=>
{
if(count > 0)
{
  setcount(prev => 
  {
    const newCount = prev - 1;
    settotal(newCount * item.price);  
    return newCount;
  }
)
}
dispatch(addvalue(-item.price))
dispatch(addquantity(-1))


}










 const dispatch = useDispatch();



const handlebutton = ()=>
{
dispatch(deleteItem({ id: item.id, price: total }))

console.log(item.id)
}




console.log(item)
  return (
    <div className="flex gap-4 py-4  border-b last:border-b-0 lg:w-2/4 relative">
<img 
src={item.thumbnail}
className="w-24 h-24  rounded object-contain mb-6"
/>
<div className="flex-1">
  <p className="text-sm font-semibold text-gray-800">
    {item.title}
  </p>
   <div className="flex items-center gap-2 mt-3">
        <button className="border px-2 py-1 text-sm" 
        onClick={
          handleminus
        }
        
        >-</button>
        <span className="text-sm">{count}</span>
        <button className="border px-2 py-1 text-sm"
           onClick={
            handleplus
        }
        
        >+</button>
      </div>
<p className="text-sm text-gray-500 mt-3">
        {item.price}
      </p>
</div>
<MdDeleteForever className="absolute top-28 left-8 text-3xl cursor-pointer text-red-500" onClick={handlebutton} />

<div className="absolute right-5 top-28">
<span className="text-blue-950" >Sub Total: {total.toFixed(2)}</span>

</div>

    </div>
  )
}
export default CartDisplay