import { useEffect ,useLayoutEffect,useState} from 'react'

export const CheckMediaWidth = ()=>{
let matches = false
  const query = `(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px)`;
  const media = window.matchMedia(query);
  if (media.matches !== matches) {
    matches =media.matches;
  }
  const listener = () => matches = media.matches;
  window.addEventListener('resize', listener);
  return matches
}