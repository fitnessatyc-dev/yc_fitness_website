import styled from "styled-components";

export const StyledComment = styled.div`
.secondary-comment-section{
  margin-left: 70px;
  /* .borderLine{
    margin-top: 10px;
    border-top: 1px dashed red;
    width: 70px;
  } */
}
.text-area{
  width:100%;
  resize: none;
  height: 40px;
   padding: 3px;
   border: 0;
   color: ${({ theme }) =>  `${theme.textInputColor}`};
  border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius: 5px;
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  &:focus-visible{
    outline: none;
  }

}
.bg-chg{
  width: fit-content;
  background-color: ${({ theme }) => `${theme.primary}`};
  border-radius: 5px;
  padding: 5px;
  cursor: pointer;
}
.hover-func{
  cursor: pointer;
  /* transition: all 0.3s ease-in-out; */
  .comment-func-block{
  transition: all 0.3s ease-in-out;
    overflow: hidden;
    background-color: ${({ theme })=> `${theme.primary}`};
    border-radius: 8px;
    height: 0;
    z-index : 100;
    position : relative;
  }
  &:hover{
    .comment-func-block{
      padding: 10px;
      height: fit-content;
    }
  }
}

.modalForm{
    background: ${({ theme })=> `${theme.primary}`};
    padding: 10px;
    border-radius: 10px;
    width: 400px;
}
`