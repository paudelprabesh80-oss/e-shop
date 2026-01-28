import { useEffect } from "react"

import { api } from "../container/Url"
import { useDispatch, useSelector } from "react-redux"
import { addintial } from "../store/products.slice"

const Server = ()=> {
const value = useSelector((state)=>
state.category
)

const dispatch = useDispatch();



 useEffect(()=> {
let url;

  if (!value || value === "All") {
    url = api; 
  } else {
    url = `${api}/category/${encodeURIComponent(value.toLowerCase())}`;
  }

console.log(url)
fetch(url)
.then((res) => res.json())
 
.then((data) => {
  dispatch(addintial(data.products))
})
.catch((err) => console.error(err));
 },[value,dispatch])
return (
<>
</>
)







}
export default Server