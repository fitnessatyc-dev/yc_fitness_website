import styled from "styled-components";

export const StyledMessageList = styled.div`
background-color: #323232;
min-height: 93.5vh;
overflow-x:hidden;
overflow-y: scroll;
&::-webkit-scrollbar {
    display: none;
}

.outlet{
  padding-right:0;
  padding-left:0;
  background-color :black;
  overflow-y:scroll;
  &::-webkit-scrollbar {
    display: none;
}
}
.navbar{
  /* position: absolute; */
  background-color: black;
  padding: 10px;
  margin-bottom: 8px;
  /* z-index: 2; */
  /* width: 100%; */
  .search{
    background-color: #E8E9E8;
    display: flex;
    border-radius: 3px;
    padding: 4px 8px;
  }
  input{
      color: black;
      border:0;
      background-color: transparent;
      width: 100%;
      &:focus-visible{
        outline: none !important;
      }
      &::placeholder{
        /* color: #D4AF37 !important; */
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
    // border-bottom: 2px solid #D4AF37;
    // padding-bottom: 5px;
    // padding-top: 5px;
    .group-circle{
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: #D4AF37;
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
    background-color: #D4AF37;
    border-radius: 20px;
    padding: 8px;
    margin-bottom: 10px;
}
.modalForm{
    background-color: black;
    border-radius: 8px;
    transition: all 0.5s ease;
    max-width: 50vw;
    overflow: auto;
    padding: 37px;
    border: 1px solid #D4AF37;
    .scrollable {
      overflow: auto;
      height: 70vh;
      &::-webkit-scrollbar {
        display: none;
      }
    }
    .custom-border {
      border: 1px solid #d4af37;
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
      color: white;
      border-bottom: 1px solid #d4af37;
      border-radius: 5px;
      background-color: black;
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
      border: 1px solid #d4af37;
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
      border-bottom: var(--size) solid #d4af37;
      top: 15%;
      opacity: 0;
    }

    .custom-select::after {
      border-left: var(--size) solid transparent;
      border-right: var(--size) solid transparent;
      border-top: var(--size) solid #d4af37;
      top: 45%;
      opacity: 0;
    }
    .CheckBgColor {
      background-color: #d4af37;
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
      background-color: #d4af37;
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
  border-bottom : 1px solid #d4af37;
  padding-bottom : 10px;
}
`