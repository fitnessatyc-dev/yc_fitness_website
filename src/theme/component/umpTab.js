import styled from "styled-components";

export const StyledUMPTab = styled.section`
cursor: pointer;
margin-bottom: 17px;

.tab{
  width: 100%;
  display: flex;
  justify-content: start;
  align-items: center;
  background-color: #D4AF37;
  padding: 12px;
  gap:10px;
  border-radius: 8px;
  transition: all 0.5s ease;
  &.flexcol{
    flex-direction: column;
  }
}
.active{
  border: 1px solid #D4AF37;
  border-radius: 8px;
  padding-block: 5px;
  .tab{
    scale: 0.95;

  }
  }
`