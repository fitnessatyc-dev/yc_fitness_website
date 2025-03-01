import styled from "styled-components";

export const StyledRegister = styled.section`
.bg-color{
  position: absolute;
  top: 25%;
  left: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  max-width: 500px;
  width: 100%;
  z-index: 2;
  transform: translate(-250px,-150px);
  .middle-text{
    display: flex;
    flex-direction: column;
    gap:4px;
    justify-content: center;
    align-items: center;
  background: rgba(0, 0, 0, 0.40);
  border-radius: 10px;
  width: 100%;
  }
}
svg{
  fill:#D4AF37 !important;
}
.form-style{
width: 100%;
padding: 1% 10% 10%;
  .input-style{
    display: flex;
    /* flex-direction: column; */
    
    align-items: center;
    gap: 10px;
    width: 100%;
    border-bottom: 1px solid #D4AF37;
    margin-bottom: 30px;
    padding-bottom:10px;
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
.actionButton{
  svg{
  fill:black !important;
  }
}
}
.opt-button{
  min-width: fit-content;
    padding: 8px;
    margin-right: 10px;
}

.iti__selected-dial-code{
  color : white;
}

.iti__search-input{
  color : black !important;
}

.iti__arrow{
  border-top-color : #D4AF37;
  border-bottom-color : #D4AF37;
}
`