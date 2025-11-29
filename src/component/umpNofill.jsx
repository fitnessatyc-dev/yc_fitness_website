import React, { useEffect, useState } from 'react';
import { StyledUmpNoFillTab } from "../theme";
import { TextCom } from './TextCom';
import { useTheme } from 'styled-components';

const UmpNofillTab = ({text,image,imgwidth,imgheight,className,...props})=>{
  const theme = useTheme();
  return(
    <StyledUmpNoFillTab className={`${className} ${image ? 'imagewrap' : ''}`} {...props}>
      {image && <img src={image} width={imgwidth? imgwidth : '30px'} height={imgheight ? imgheight : '30px'} />}
      {text && <TextCom color={theme.textColor} align={'center'}>{text}</TextCom>}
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