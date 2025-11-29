import styled from "styled-components";

export const StyledBecomeTrainer = styled.section`
background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 8px;
padding: 15px;
height: 93.5vh;
overflow-y: scroll;

&::-webkit-scrollbar {
    display: none;
}
.main-form-group{
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius: 8px;
}
.pdf-tab{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 2px;
  border-radius: 5px;
  margin-bottom: 3px;
}
/* .circle-div{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  width: 30px;
  height: 30px;
  padding: 5px;
  border-radius: 50%;
} */
.img-style{
  padding-inline:4px;
}
.image-item{
  background-color:  ${({ theme }) =>  `${theme.primary}`};
  width: fit-content;
  padding: 10px;
  border-radius: 8px;
  position: relative;
  .cross-button{
    position: absolute;
    right: 0;
    top: 0;
    z-index: 2;
    border: none;

  }
}
.border-color{
  border-right: ${({ theme }) =>  `1px solid ${theme.primary}`};
}
.form-fill{
  padding: 20px;
  @media(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
    padding: 0px;
  }
  .flex-input{
    display: flex;
    justify-content: start;
    align-items: end;
    gap: 20px;
    margin-bottom: 35px;
    .right-side-input{
      width: 68%;
    }
    @media(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
      margin-bottom: 15px;
      .right-side-input{
      width: 55%;
    }
  }
  }
  .input-style{
    display: flex;
    /* flex-direction: column; */
    justify-content: center;
    align-items: end;
    gap: 10px;
    width: 40%;
   
    border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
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
        color: ${({ theme }) =>  `${theme.primary} !important`};
        opacity: 1 !important;
      }
    }
  }
}
`