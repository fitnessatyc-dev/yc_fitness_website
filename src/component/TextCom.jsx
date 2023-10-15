import React from "react";
import { StyledTextCom } from "../theme";


export const TextCom = ({as,color,size,align,className,fontfamily,children})=>{
  return(
    <StyledTextCom as={as} align={align} color={color} fontfamily={fontfamily} size={size} className={className}>
{children}
    </StyledTextCom>
  )
}