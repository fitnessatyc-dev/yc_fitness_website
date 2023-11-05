import styled from "styled-components";

export const StyledTextCom = styled.p`
color: ${props => props?.color};
font-family: ${props => props?.fontfamily};
font-size: ${props => props?.size ? props?.size : '16'}px;
text-align: ${props => props?.align};
`