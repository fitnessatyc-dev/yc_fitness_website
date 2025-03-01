import styled from "styled-components";

export const StyledButtonCom = styled.button`
border-radius : 4px;
border :none;
font-family:Inter;
background-color: ${props => props?.bgcolor ? props?.bgcolor : '#D4AF37'};
/* border-radius: 50%; */
color : ${props => props?.color ? props?.color : "black"};
border:${props => props?.bordercolor ? ` 1px solid ${props?.bordercolor} ` : null};
&.circle{
  border-radius: 50%;
  width: 30px;
  height: 30px;
}
&:hover{
  background-color: #f7c41c;
  color : black;
}
&.transparent{
  background-color: transparent;
  &:hover{
  background-color: transparent;
}
}
.wrap{
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 5px;
}
/* display: flex; */
`