import styled from "styled-components";
export const StyledShop = styled.div`
.shop{
  background-color: black;
  border-radius: 4px;
  padding: 27px;
  padding-top: 30px;
  height: 93.5vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  }
  .bg-color{
    background-color: #D4AF37;
    padding: 8px;
    border-radius: 8px;

  }
  .text-area{
  /* width:100%; */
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
.one-of-shop{
  background-color: #D4AF37;
  padding: 15px;
  border-radius: 10px;
  color: black;
}
}
`