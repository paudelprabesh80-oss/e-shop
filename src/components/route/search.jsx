
import { useSelector } from "react-redux"
import FullSearch from "../Fullsearch"
const Search = ()=>
{


const items = useSelector((state)=>
state.products
)
const searchvalue = useSelector((state)=>
state.search
)
console.log(searchvalue)

const founditem = items.filter((product)=>
(
product.title.toLowerCase().includes(searchvalue.toLowerCase())
)

)

console.log(founditem)


return (
  <>


   <div className="bg-slate-200 px-4 sm:px-6 lg:px-32 py-6">
      <h1 className="mb-6 text-blue-950 font-bold text-2xl">
        OUR PRODUCTS
      </h1>
        <div className="flex flex-wrap gap-5 "> 
 {founditem.length > 0 ? (
          founditem.map(item => <FullSearch key={item.id} item={item} />)
        ) : (
          <p className="text-gray-500">No products found for "{searchvalue}"</p>
        )}
</div>
</div>



  </>
)


}
export default Search