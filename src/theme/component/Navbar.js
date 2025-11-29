import styled from "styled-components";

export const NavBarStyled = styled.section`
overflow-x:hidden;
border-radius: 0px 0px 10px 10px;
background: rgba(0, 0, 0, 0.40);
backdrop-filter: blur(2px);
position: absolute;
z-index: 2;
/* display: flex;
justify-content: space-between;
align-items: center; */
padding:10px;
.logo-group{
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
}
.function-group{
  display: flex;
  justify-content: end;
  align-items: center;
  gap: 10px;
}

.theme-select{
  background-color : transparent;
  border : ${({ theme }) =>  `1px solid ${theme.primary}`};
  color : ${({ theme }) =>  `${theme.primary}`};
  width : 100px;
  border-radius: 5px;
}
`