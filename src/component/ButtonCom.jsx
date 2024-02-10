import React, { memo } from "react";
import { useDispatch, useSelector } from "react-redux";

import { StyledButtonCom } from "../theme";
import { BankInfo, ChangeTheme } from "../store/other/otherSlice";

export const ButtonCom = memo(({ icon, bgColor, children, onClick, borderColor, className, ...props }) => {
  const themeColor = useSelector((state) => state.other)
  return (
    <StyledButtonCom className={className} bgcolor={bgColor} bordercolor={borderColor} onClick={onClick} {...props}>
      <div className="wrap">
        {icon && icon}
        {children && children}
      </div>
    </StyledButtonCom>
  )
})