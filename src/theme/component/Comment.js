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
`