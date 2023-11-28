import styled from "styled-components";

export const StyledPost = styled.div`
.post{
  width: 100%;
  border: 1px solid #D4AF37;
  padding:17px;
  border-radius: 10px;
  margin-bottom: 10px;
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
`