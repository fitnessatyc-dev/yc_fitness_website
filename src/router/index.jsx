import {RouterProvider,useLocation} from 'react-router-dom'
import { router } from "./routes";

const RouteController =()=>{
  return(
    <RouterProvider router={router}/>
  )
}
export default RouteController