import { useSelector } from "react-redux";

const Bagdisplay = () => {
 
  const items = useSelector(state => state.cart.items) || [];
  const total = Number(useSelector(state => state.cart.totalvalue)) || 0;

  return (
    <div className="
      w-full 
      lg:w-80 
      bg-white 
      p-4 
      h-fit 
      sticky 
      top-24
    ">
      <h1 className="font-semibold text-gray-800">Order Summary</h1>

      <hr className="my-3" />

      <div className="flex justify-between text-sm mb-2">
        <span>Selected Items ({items.length})</span>
        <span>${total.toFixed(2)}</span>
      </div>

      <div className="flex justify-between text-sm mb-2">
        <span>Discount</span>
        <span>$0.00</span>
      </div>

      <div className="flex justify-between text-sm mb-3">
        <span>Delivery</span>
        <span>$10.00</span>
      </div>

      <hr className="my-3" />

      <div className="flex justify-between font-semibold mb-4">
        <span>Grand Total</span>
        <span>${ (total + 10).toFixed(2)}</span>
      </div>

      <button className="
        w-full 
        bg-yellow-400 
        py-2 
        rounded 
        font-medium
      ">
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Bagdisplay;
