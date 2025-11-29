import styled from "styled-components";

export const StyledButtonCom = styled.button`
border-radius : 4px;
border :none;
font-family:Inter;
background-color: ${({ theme }) => 
    theme.primary || '#D4AF37'};
color : 'black';
border: ${({ bordercolor }) =>
    bordercolor ? `1px solid ${bordercolor}` : 'none'};
&.circle{
  border-radius: 50%;
  width: 30px;
  height: 30px;
}
&:hover{
  background-color: ${({ theme }) => theme.primary || '#f7c41c'};
    color: black;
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