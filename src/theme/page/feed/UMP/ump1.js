import styled from "styled-components"
export const StyledUMP1 = styled.section`
background-color: black;
border-radius: 8px;
padding: 20px;
padding-top: 30px;
height: 100%;

.form{
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius: 8px;
  height: 55vh;
  /* height: 55vh; */

  .flex-input{
    display: flex;
    justify-content: start;
    align-items: end;
    gap: 20px;
    margin-bottom: 28px;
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
  .custom-select {
  min-width: 20px;
  position: relative;
}

select {
  appearance: none;
  /*  safari  */
  -webkit-appearance: none;
  /*  other styles for aesthetics */
  width: 52%;
  font-size: 14px;
  /* padding: 0.675em 6em 0.675em 1em; */
  background-color: transparent;
  border: 0px;
  border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
  /* border-radius: 0.25rem; */
  color: white;
  cursor: pointer;
}

.custom-select::before,
.custom-select::after {
  --size: 0.3rem;
  content: "";
  position: absolute;
  left: 32vw;
  pointer-events: none;
}

.custom-select::before {
  border-left: var(--size) solid transparent;
  border-right: var(--size) solid transparent;
  border-bottom: ${({ theme }) =>  `var(--size) solid ${theme.primary}`};
  top:15%;
}

.custom-select::after {
  border-left: var(--size) solid transparent;
  border-right: var(--size) solid transparent;
  border-top: ${({ theme }) =>  `var(--size) solid ${theme.primary}`};
  top: 45%;
}
.margin-for-fill{
  margin-bottom: 35px;
  @media(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  margin-bottom: 10px;
  }
}
}
`