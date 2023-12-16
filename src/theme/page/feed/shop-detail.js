import styled from "styled-components";

export const StyledShopDetail = styled.div`
.shopdetail{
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
  .one-item-list{
    background-color: #D4AF37;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 12px;
  }
}
`