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
   color: white;
  border-bottom: 1px solid #D4AF37;
  border-radius: 5px;
  background-color: black;
  &:focus-visible{
    outline: none;
  }

}
.bg-chg{
  width: fit-content;
  background-color: #D4AF37;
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
    background-color: #D4AF37;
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
    background: #D4AF37;
    padding: 10px;
    border-radius: 10px;
    width: 400px;
}
`