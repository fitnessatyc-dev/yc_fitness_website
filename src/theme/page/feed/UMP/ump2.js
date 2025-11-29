import styled from "styled-components";

export const StyledUMP2 = styled.section`
background-color: ${({ theme }) =>  `${theme.bgColor}`};
padding: 20px;
border-radius: 8px;
padding-top: 30px;
height: 93.5vh;
overflow-y: scroll;
&::-webkit-scrollbar {
    display: none;
}
.physical,.preferred{
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius: 8px;
  padding: 18px;
  margin-bottom: 10px;
  height: 60.5vh;
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
}
&.ump2{
@media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 100.5%;
}
}
  &.ump3{
    height: 50vh;
@media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 100.5%;
}
    .physicaltab{
      display: flex;
      justify-content: center;
      align-items: center;
      &.fit-content{
        width: fit-content;
      }
      .tab{
        gap: 0px;
        /* width: 0%; */
      }
    }
  }
  &.ump4{
    overflow-y: scroll;
    &::-webkit-scrollbar {
    display: none;
}
    @media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 100.5%;
}
  }
  &.ump5{
    height: 60vh;
    @media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 100.5%;
}
  }
  &.ump6{
    @media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 100.5%;
}
  }
  &.ump7{
    @media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 100.5%;
}
  }
  &.ump8{
    height: 63vh;
    @media(min-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px) {
  height: 98%;
}
  }
  &.ump8-1 {
    height: fit-content;
  }
  &.ump8-2{
    height: 100%;
  }
  &.ump9{
    height: 56vh;
    .imagewrap{
      width: fit-content;
      padding: 20px;
      border-radius: 10px;
      min-width: 100px;
    }
    
  }
}
.flex-input{
    display: flex;
    justify-content: start;
    align-items: end;
    gap: 20px;
    margin-bottom: 20px;
  }
  .input-style{
    display: flex;
    /* flex-direction: column; */
    justify-content: center;
    align-items: end;
    gap: 10px;
    width: 40%;
    border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
    &.border-custom-dark{
      border:1px solid black;
      border-radius: 5px;
    }
    /* margin-bottom: 30px;
    padding-bottom:10px; */
    input{
      color: white;
      border:0;
      background-color: transparent;
      width: 100%;
      &:focus-visible{
        outline: none !important;
      }
      &::placeholder{
        color: ${({ theme }) =>  `${theme.primary} !important`};
        opacity: 1 !important;
      }
    }
  }
  .ump6-bodypart{
    .back,.butt,.legs,.chest,.arms,.abs{
      position: absolute;
      z-index: 2;
    }
    .img-control{
      position: absolute;
    top: -5%;
    left: 10%;
    scale: 0.9;
    }
    .something{
      background-color: ${({ theme }) =>  `${theme.primary}`};
      width: 47%;
      margin: auto;
      border-radius: 8px;
      overflow-x: hidden;
      /* height: 100%; */
      z-index: 3;
    }
    .back{
      top: 3%;
    }
    .butt{
      top: 30%;
      left: 6%;
    }
    .legs{
      bottom: 20%;
      left: 5%;
    }
    .chest{
      top: 0%;
      /* right: 1%; */
      left: 76%;
    }
    .arms{
      top: 25%;
      right: 3%;
    }
    .abs{
      bottom: 23%;
      right: 5%;
    }
    .body-responsive{
      width: 411px;
      @media(max-width:1223px){
        scale: 0.8;
      }
      @media(max-width:1013px){
        scale: 0.7;
      }
      @media(max-width:904px){
        scale: 0.6;
      }
    }
  }
  .modalForm{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    overflow-y: scroll;
    height: fit-content;
    &::-webkit-scrollbar {
    display: none;
}
    
  }
  .last-border{
    border: 1px solid black;
    border-radius: 5px;
    padding: 6px 10px;
    margin-bottom: 10px;
  }
  .headerOfmodal{
    border-bottom: 1px solid black;
    border-radius: 8px;
    padding: 8px;
  }
  .image-item{
  background-color:  ${({ theme }) =>  `${theme.primary}`};
  border: 1px solid black;
  width: fit-content;
  padding: 10px;
  border-radius: 8px;
  position: relative;
  .cross-button{
    position: absolute;
    right: 0;
    top: 0;
    z-index: 2;
    border: none;
  }
}
.img-style{
  padding-inline:4px;
}

.overview-modal{
    padding : 30px;
    position : absolute;
    left : 50%;
    top : 50%;
    transform : translate(-50%,-50%);
    max-height : 400px;
    overflow : auto;
  }
`