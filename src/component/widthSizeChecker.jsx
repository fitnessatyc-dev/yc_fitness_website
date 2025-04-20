import { useEffect, useState } from "react";

const widthSizeChecker = (data)=>{
    const [matches,setMatches] =useState(false)

  useEffect(() => {

    const checkWindowSize =  ()=>{
      const query = `(max-width: ${data}px)`;
      setMatches(window.matchMedia(query).matches)
      // console.log('alasldk;jf;alsflkjsdlkfj',window.matchMedia(query))
    }
    window.addEventListener('resize',checkWindowSize);

    return ()=>{
      window.removeEventListener('resize',checkWindowSize)
    }
  }, []);
  return matches;
}
export {widthSizeChecker}