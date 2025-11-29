import styled from "styled-components";

export const StyledShopDetail = styled.div`
.shopdetail{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  border-radius: 4px;
  padding: 27px;
  padding-top: 30px;
  height: 93.5vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  }
  .bg-color{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    padding: 8px;
    border-radius: 8px;

  }
  .one-item-list{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 12px;
    height: 94%;
  }
}
.addFullStar {
  fill: ${({ theme }) =>  `${theme.primary}`};
}
.pure-modal-backdrop{
left: -55px;
}

.modalForm{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    overflow-y: scroll;
    height: fit-content;
    padding: 20px;
    &::-webkit-scrollbar {
    display: none;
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
  .image-item{
  background-color:  ${({ theme }) =>  `${theme.primary}`};
  border: 1px solid black;
  width: fit-content;
  padding: 10px;
  border-radius: 8px;
  position: relative;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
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
  }

.shop{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  border-radius: 4px;
  padding: 27px;
  padding-top: 30px;
  height: 93.5vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  }
  .bg-color{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    padding: 8px;
    border-radius: 8px;

  }
  .text-area{
  /* width:100%; */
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
.one-of-shop{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 15px;
  border-radius: 10px;
  color: black;
}
}

.modalForm{
    background-color: ${({ theme }) =>  `${theme.bgColor}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    overflow-y: scroll;
    height: fit-content;
    padding: 20px;
    &::-webkit-scrollbar {
    display: none;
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
  }
  .pure-modal-backdrop{
    left:-16%;
  }
input[type="radio"] {
  display: none;
}
.star {
  cursor: pointer;
  font-size: 40px;
  margin: 5px;
}
.hover-func{
  cursor: pointer;
  /* transition: all 0.3s ease-in-out; */
  .comment-func-block{
  transition: all 0.3s ease-in-out;
    overflow: hidden;
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    height: 0;
    z-index : 100;
    right : 50%;
    position : absolute;
  }
  &:hover{
    .comment-func-block{
      padding: 10px;
      height: fit-content;
    }
  }
}

.back-button{
  color: ${({ theme }) =>  `${theme.textColor}`};
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 20px;
}
`