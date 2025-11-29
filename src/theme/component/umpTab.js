import styled from "styled-components";

export const StyledUMPTab = styled.section`
cursor: pointer;
margin-bottom: 17px;

.tab{
  width: 100%;
  display: flex;
  justify-content: start;
  align-items: center;
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 8px;
  gap:10px;
  border-radius: 8px;
  transition: all 0.5s ease;
  &.flexcol{
    flex-direction: column;
  }
}
.active{
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius: 8px;
  padding-block: 5px;
  .tab{
    scale: 0.95;

  }
  }
`