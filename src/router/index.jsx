import {RouterProvider,useLocation} from 'react-router-dom'
import { router } from "./routes";
import { useEffect, useState } from 'react';



const RouteController =()=>{
const [matches,setMatches] =useState(false)

  useEffect(() => {

    const checkWindowSize =  ()=>{
      const query = `(max-width: 767px)`;
      setMatches(window.matchMedia(query).matches)
      console.log('alasldk;jf;alsflkjsdlkfj',window.matchMedia(query))
    }
    window.addEventListener('resize',checkWindowSize);

    return ()=>{
      window.removeEventListener('resize',checkWindowSize)
    }
  }, []);
  return(

    !matches ? <RouterProvider router={router}/>  : 'hello'
  )
}
export default RouteController