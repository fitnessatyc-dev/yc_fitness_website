import { useState,useEffect, useLayoutEffect } from 'react'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { TextCom } from "./TextCom"
import { CheckMediaWidth } from './CheckMediaWidth'
const PageHeader = ({text}) => {
  const [matches, setMatches] = useState(false);
useLayoutEffect(()=>{
  const query = `(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px)`;
  const media = window.matchMedia(query);
  if (media.matches !== matches) {
      setMatches(media.matches);
  }
  const listener = () => setMatches(media.matches);
  window.addEventListener('resize', listener);
  // return () => window.removeEventListener('resize', listener);
},[])

  return (
    <>
      <div className={`container-fluid d-flex justify-content-between align-items-center ${matches ? 'mb-3' : 'mb-5'}`}>
        <TextCom color={'#D4AF37'} size={24}>YC Fitness</TextCom>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <TextCom color={'#D4AF37'}>Support</TextCom>
          <div className="d-flex justify-content-center align-items-center" 
          style={{backgroundColor:'#D4AF37',width:'30px',height:'30px',padding:'5px',borderRadius:'50%'}}>
            <TfiHeadphoneAlt />
          </div>
        </div>
      </div>
      {
        text &&
        <div className="container-fluid">
          <TextCom color={'#D4AF37'} className={'fw-bold'}>{text}</TextCom>
        </div>
      }
    </>
  )

}

export { PageHeader }