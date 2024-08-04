import {RouterProvider,useLocation} from 'react-router-dom'
import { router } from "./routes";
import { useEffect, useState } from 'react';
import AppDownload from '../page/mobile-view/mobileAppDownload';



const RouteController =()=>{
const [matches,setMatches] =useState(false)

  useEffect(() => {

    const checkWindowSize =  ()=>{
      const query = `(max-width: 767px)`;
      setMatches(window.matchMedia(query).matches)
    }
    window.addEventListener('resize',checkWindowSize);
    window.addEventListener('load',checkWindowSize);
    return ()=>{
      window.removeEventListener('resize',checkWindowSize)
    window.removeEventListener('load',checkWindowSize);

    }
  }, []);

  return(

    !matches ? <RouterProvider router={router}/>  : <AppDownload/>
  )
}
export default RouteController