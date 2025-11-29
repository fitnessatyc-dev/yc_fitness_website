import styled from "styled-components";

export const StyledUpgradeMemberPlan = styled.section`
background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
height: 93.5vh;
overflow-y: scroll;
&::-webkit-scrollbar {
    display: none;
}
    .back-button{
  color: ${({ theme }) =>  `${theme.textColor}`};
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 20px;
}
`