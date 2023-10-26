import styled from "styled-components";

export const StyledUMP2 = styled.section`
background-color: black;
padding: 20px;
border-radius: 8px;
.physical,.preferred{
  border: 1px solid #D4AF37;
  border-radius: 8px;
  padding: 8px;
  margin-bottom: 10px;
}
.flex-input{
    display: flex;
    justify-content: start;
    align-items: end;
    gap: 20px;
    margin-bottom: 20px;
  }
  .input-style{
    display: flex;
    /* flex-direction: column; */
    justify-content: center;
    align-items: end;
    gap: 10px;
    width: 40%;
    border-bottom: 1px solid #D4AF37;
    /* margin-bottom: 30px;
    padding-bottom:10px; */
    input{
      color: white;
      border:0;
      background-color: transparent;
      width: 100%;
      &:focus-visible{
        outline: none !important;
      }
      &::placeholder{
        color: #D4AF37 !important;
        opacity: 1 !important;
      }
    }
  }
`