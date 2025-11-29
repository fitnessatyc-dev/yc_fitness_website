import styled from "styled-components";

export const StyledUmpNoFillTab = styled.section`
border: ${({ theme }) =>  `1px solid ${theme.primary}`};
border-radius: 5px;
padding: 15px;
margin-bottom: 20px;
cursor: pointer;
transition: all 0.4s ease;
&.imagewrap{
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  gap: 8px;
}
&.active{
  border:0px;
  background-color: ${({ theme }) =>  `${theme.primary}`};
  p{
    color: black !important;
  }
}
`