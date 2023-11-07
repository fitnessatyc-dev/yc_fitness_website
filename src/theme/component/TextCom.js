import styled from "styled-components";

export const StyledTextCom = styled.p`
color: ${props => props?.color};
font-family: ${props => props?.fontfamily};
font-size: ${props => props?.size ? props?.size : '16'}px;
text-align: ${props => props?.align};

@media(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  font-size: ${props => props?.smallsize ? props?.smallsize : ''}px;

}
`