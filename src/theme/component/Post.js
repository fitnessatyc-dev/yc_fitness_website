import styled from "styled-components";

export const StyledPost = styled.div`
.share-post-inner{
  padding : 15px;
  background-color : ${({ theme }) =>  `${theme.reelBackground}`};
  border-radius: 10px;
  position : relative;
}
.post.reels-post{
 
  
}
.post-head{
  margin-bottom : 30px;
  
}
.post-header{
  
  background-color : rgba(217,217,217,0.4);
  position : absolute;
  z-index : 2;
  top : 0;
  left:0;
  right:0;
  padding: 10px 15px;
}

.post-header-bottom{
  position : absolute;
  z-index : 2;
  bottom : 0;
  left:0;
  right:0;
  padding: 10px 25px;
}

.caption-margin{
  margin-top : 300px;
}

.post-category{

}

.abs-carousel{
  position : absolute;
  top : 0;
  left : 0;
  right : 0;
  z-index : 1;
  border-radius : 10px;
}
.post{
  width: 100%;
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  padding:17px;
  border-radius: 10px;
  margin-bottom: 10px;
}
.report-modal{
  background: ${({ theme }) => `${theme.primary}`};
    padding: 10px;
    min-height: 300px;
}
.text-area{
  width:100%;
  resize: none;
  height: 90px;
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
  background-color: ${({ theme }) =>  `1px solid ${theme.primary}`};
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
    background-color: ${({ theme }) =>  `1px solid ${theme.primary}`};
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