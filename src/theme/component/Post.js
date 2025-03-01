import styled from "styled-components";

export const StyledPost = styled.div`
.post{
  width: 100%;
  border: 1px solid #D4AF37;
  padding:17px;
  border-radius: 10px;
  margin-bottom: 10px;
}
.report-modal{
  background: #D4AF37;
    padding: 10px;
    min-height: 300px;
}
.text-area{
  width:100%;
  resize: none;
  height: 90px;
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
    .blocked{
      &:active{
        color: red;
      }
      &:visited{
        color: red;
      }
    }
  }
  &:hover{
    .comment-func-block{
      padding: 10px;
      height: fit-content;
    }
  }
}
`