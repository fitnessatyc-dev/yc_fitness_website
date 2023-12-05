import React, { useMemo } from "react";
import { StyledTextCom } from "../theme";


export const TextCom = ({ as, color, size, smallsize, align, className, fontfamily, children, ...props }) => {

  return (
    <StyledTextCom as={as} align={align} color={color} fontfamily={fontfamily} size={size} smallsize={smallsize} className={className} {...props}>
      {children}
    </StyledTextCom>
  )
}