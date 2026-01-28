 import { useSelector } from "react-redux"
import CartDisplay from "../CartDisplay"
import Bagdisplay from "../Bagdisplay"

 const Cart = ()=>
{

const items = useSelector((state)=>
state.products
)
const bagitem = useSelector((state)=>
state.cart.items
)


const sliceitems = items.filter((item)=>
  bagitem.includes(item.id)
)

  return (
    


<div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-6">

<div className=" flex-1 bg-white p-5  gap-y-2 ">
  <h1 className="font-bold text-cyan-600 mb-5">My Cart</h1>





 {sliceitems.length === 0 ? (
    <p className="text-gray-500 flex items-center justify-center">  🛒 Your cart is empty</p>
  ) : (
    sliceitems.map(item => <CartDisplay key={item.id} item={item} />)
  )}



 </div>

<Bagdisplay/>

 </div>



  )
}
export default Cart