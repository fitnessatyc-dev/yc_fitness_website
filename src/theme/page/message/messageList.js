import styled from "styled-components";

export const StyledMessageList = styled.div`
background-color: ${({ theme }) =>  `${theme.superbgColor}`};
min-height: 93.5vh;
overflow-x:hidden;
overflow-y: scroll;
&::-webkit-scrollbar {
    display: none;
}

.outlet{
  padding-right:0;
  padding-left:0;
  background-color :${({ theme }) =>  `${theme.bgColor}`};
  overflow-y:scroll;
  &::-webkit-scrollbar {
    display: none;
}
}
.navbar{
  /* position: absolute; */
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  padding: 10px;
  margin-bottom: 8px;
  /* z-index: 2; */
  /* width: 100%; */
  .search{
    
    display: flex;
    border-radius: 3px;
    padding: 4px 8px;
    button{
      background-color: ${({ theme }) =>  `${theme.superbgColor}`};
      margin-left : 10px;
    }
  }
  input{
      color: black;
      border:0;
      border-radius : 5px;
      background-color: #fff;
      padding : 5px 15px;
      width: 100%;
      &:focus-visible{
        outline: none !important;
      }
      &::placeholder{
        
        opacity: 1 !important;
      }
    }
}
  
 .group{
  .groupItem{
    display: flex;
    justify-content: start;
    align-items: center;
    gap: 10px;
    // border-bottom: ${({ theme }) =>  `2px solid ${theme.primary}`};
    // padding-bottom: 5px;
    // padding-top: 5px;
    .group-circle{
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: ${({ theme }) =>  `${theme.primary}`};
      position: relative;
    }
  }
}
.create-group{
    display: flex;
    justify-content: end;
    align-items: center;
    gap: 10px;
    padding-bottom: 5px;
    padding-top: 5px;
    padding-left: 10px;
    padding-right: 10px;
    width: fit-content;
    text-align: right;
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 20px;
    padding: 8px;
    margin-bottom: 10px;
}
.modalForm{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    max-width: 50vw;
    overflow: auto;
    padding: 37px;
    border: ${({ theme }) =>  `1px solid ${theme.primary}`};
    .scrollable {
      overflow: auto;
      height: 70vh;
      &::-webkit-scrollbar {
        display: none;
      }
    }
    .custom-border {
      border: ${({ theme }) =>  `1px solid ${theme.primary}`};
      border-radius: 8px;
      padding: 10px;
      margin-top: 10px;
    }
    .text-area {
      width: 100%;
      resize: none;
      height: 40px;
      padding: 3px;
      border: 0;
      color: ${({ theme }) =>  `${theme.textInputColor}`};
      border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
      border-radius: 5px;
      background-color: ${({ theme }) =>  `${theme.bgColor}`};
      &:focus-visible {
        outline: none;
      }
    }
    .custom-select {
      min-width: 20px;
      position: relative;
    }
    select {
      /* appearance: none; */
      /*  safari  */
      /* -webkit-appearance: none; */
      /*  other styles for aesthetics */
      width: 100%;
      font-size: 14px;
      /* padding: 0.675em 6em 0.675em 1em; */
      background-color: transparent;
      /* border: 0px; */
      border: ${({ theme }) =>  `1px solid ${theme.primary}`};
      border-radius: 0.25rem;
      color: white;
      cursor: pointer;
    }

    .custom-select::before,
    .custom-select::after {
      --size: 0.3rem;
      content: "";
      position: absolute;
      left: 32vw;
      pointer-events: none;
    }

    .custom-select::before {
      border-left: var(--size) solid transparent;
      border-right: var(--size) solid transparent;
      border-bottom: ${({ theme }) =>  `var(--size) solid ${theme.primary}`};
      top: 15%;
      opacity: 0;
    }

    .custom-select::after {
      border-left: var(--size) solid transparent;
      border-right: var(--size) solid transparent;
      border-top: ${({ theme }) =>  `var(--size) solid ${theme.primary}`};
      top: 45%;
      opacity: 0;
    }
    .CheckBgColor {
      background-color: ${({ theme }) =>  `${theme.primary}`};
      border-radius: 10px;
      padding: 5px;
      /* position: absolute;
  bottom: 0;
  left: 25px;
  width: 90%;
  z-index: 9; */
    }
    .upload-tab {
      position: relative;
      background-color: ${({ theme }) =>  `${theme.primary}`};
      border-radius: 8px;
      width: fit-content;
      padding: 15px;
      margin-bottom: 7px;
      max-height: 150px;
      .video-tag {
        position: relative;
        .play-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
      }
      .delete-icon {
        position: absolute;
        top: 0;
        right: 0;
        z-index: 2;
      }
    }
}

.count-bubble{
  width : 25px;
  height : 25px;
  color : white;
  display : grid;
  place-items : center;
  top : -15px;
  right : 0;
  }
.mentioned-bubble{
  width : 25px;
  height : 25px;
  color : white;
  display : grid;
  place-items : center;
  top : -15px;
  left : 0;
  
  }
.chat-row{
  border-bottom : ${({ theme }) =>  `1px solid ${theme.primary}`};
  padding-bottom : 10px;
}

.theme-select{
  background-color : transparent;
  border : ${({ theme }) =>  `1px solid ${theme.textColor}`};
  color : ${({ theme }) =>  `${theme.textColor}`};
  width : 100px;
  border-radius: 5px;
}

.incoming-modal{
    width : 100%;
    max-width : 400px;
    background-color : ${({ theme }) =>  `${theme.primary}`};
    border-radius : 8px;
    padding : 20px;
    position : fixed;
    left : 50%;
    top : 10px;
    z-index : 40;
    transform : translateX(-50%);
    img {
        width : 80px;
        height : 80px;
        border-radius : 50%;
        object-fit : cover;
        margin : auto;
        display : block;
    }

    p{
        font-size : 25px;
        text-align : center;
        margin : 20px 0;
    }

    .call-buttons{
        display : flex;
        align-items : center;
        justify-content : center;
        gap : 10px;

        .accept {
            border : none;
            border-radius : 4px;
            background-color : green;
            width : 80px;
            padding : 8px 0;
            color : white;
        }

        .decline{
            border : none;
            border-radius : 4px;
            background-color : red;
            width : 80px;
            padding : 8px 0;
            color : white;
        }
    }
}
`