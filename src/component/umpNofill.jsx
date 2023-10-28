import React, { useEffect, useState } from 'react';
import { StyledUmpNoFillTab } from "../theme";
import { TextCom } from './TextCom';

const UmpNofillTab = ({text,image,imgwidth,imgheight,className,...props})=>{
  return(
    <StyledUmpNoFillTab className={`${className} ${image ? 'imagewrap' : ''}`} {...props}>
      {image && <img src={image} width={imgwidth? imgwidth : '30px'} height={imgheight ? imgheight : '30px'} />}
      {text && <TextCom color={'#D4AF37'} align={'center'}>{text}</TextCom>}
    </StyledUmpNoFillTab>
  )
}
const MakeUmpNoFillActive = (catchClass,id,multiselect =false)=>{
  let selectDiv = document.querySelectorAll(catchClass)
  if(!multiselect){
    for(let i=0;i<selectDiv.length;i++){
      if(selectDiv[i].classList.contains('active')){
        selectDiv[i].classList.remove('active')
      }
    }
  }
  selectDiv[id].classList.add('active')
}
export {UmpNofillTab,MakeUmpNoFillActive}