import styled from "styled-components";

export const StyledUmpNoFillTab = styled.section`
border: 1px solid #D4AF37;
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
  background-color: #D4AF37;
  p{
    color: black !important;
  }
}
`