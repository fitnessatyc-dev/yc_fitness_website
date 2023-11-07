import { useEffect ,useState} from 'react'

export const CheckMediaWidth = ()=>{
const [matches, setMatches] = useState(false);
useEffect(()=>{
  const query = `(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px)`;
  const media = window.matchMedia(query);
  if (media.matches !== matches) {
      setMatches(media.matches);
  }
  const listener = () => setMatches(media.matches);
  window.addEventListener('resize', listener);
  // return () => window.removeEventListener('resize', listener);
},[])
return matches;
}