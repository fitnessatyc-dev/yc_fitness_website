import styled from "styled-components";

export const StyledShopItemDetailCard = styled.div`
.shop-item-detail-card{
  width: 100%;
  border: 1px solid #D4AF37;
  /* padding-block:17px; */
  border-radius: 10px;
  margin-bottom: 10px;
}
.bgColor{
  /* background-color: red; */
  background-color: #D4AF37;
  padding-inline: 18px;
  border-radius:0px 0px 8px 8px;
  &.text-head{
  border-radius:8px 8px 0px 0px;

  }
}

.carousel .slide{

  .image-container{
    /* width:25% ; */
    &:not(:first-child){
      margin-left: 10px;
    }
    /* height: 200px; */
    img{
      width: 100%;
      object-fit: contain;
      height: 100%;
    }
  }
}
.fade:not(.show) {
    opacity: 1 !important;
}
.pure-modal-backdrop{
  background-color: #808080ba;
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
}
.pure-modal{
  max-width: 100%;
  width: auto;
}
}
.modalForm{
    /* background-color: #D4AF37; */
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    width: 100%;
    overflow-y: scroll;
    height: fit-content;
    /* margin-left: -45px; */
    &::-webkit-scrollbar {
    display: none;
}
.custom-absolute{
  position: relative;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  background: red;
}
.cross-sign{
  position: absolute;
  top: 2%;
  right: 2%;
  background-color: #D4AF37;
  width: fit-content;
  border-radius: 50%;
  padding: 2px;
  z-index: 30;
  cursor: pointer;

}
}
`