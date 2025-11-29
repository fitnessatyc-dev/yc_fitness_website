import styled from "styled-components";

export const StyledShopItemDetailCard = styled.div`
.shop-item-detail-card{
  width: 100%;
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  /* padding-block:17px; */
  border-radius: 10px;
  margin-bottom: 10px;
}
.bgColor{
  /* background-color: red; */
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding-inline: 18px;
  border-radius:0px 0px 8px 8px;
  &.text-head{
  border-radius:8px 8px 0px 0px;

  }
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
  background-color: ${({ theme }) =>  `${theme.primary}`};
  width: fit-content;
  border-radius: 50%;
  padding: 2px;
  z-index: 30;
  cursor: pointer;

}
}
.three-dot-hover{
    position: relative;
    .setting{
      position: absolute;
      left: -40px;
      background-color: ${({ theme }) =>  `${theme.primary}`};
      height: 0;
      overflow: hidden;
      padding: 0px;
      border-radius: 8px;
      transition: all 0.7s ease;
    }
    /* transition: all 0.7s ease; */

    &:hover{
      .setting{
        height: 70px;
        
      }
    }
  }
`