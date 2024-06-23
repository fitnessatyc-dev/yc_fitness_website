import styled from "styled-components";

export const StyledOneToOneChat = styled.div`
  background: black;
  /* padding-top: 51px; */
  padding-left: 10px;
  padding-right: 10px;
  height: 100vh;
  .message-block{
    height: 85%;
    overflow-y: scroll;
    &::-webkit-scrollbar {
    display: none;
}
}
&::-webkit-scrollbar {
    display: none;
}
  .chat-info{
    width: 100%;
    height: 40px;
    border-bottom: 1px solid #D4AF37;
    background-color: black;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .sent-msg {
    background: #D4AF37;
    padding: 6px;
    border-radius: 50px;
  }
  .receive-msg{
    border: 1px solid #D4AF37;
    border-radius: 50px;
    padding: 6px;
    p{
        color: #D4AF37;
    }
  }
  .flex-input{
    display: flex;
    justify-content: start;
    align-items: end;
    gap: 20px;
    margin-bottom: 28px;
  }
  .input-style{
    display: flex;
    /* flex-direction: column; */
    justify-content: center;
    align-items: end;
    gap: 10px;
    width: 90%;
    margin-inline: 10px;
    border-bottom: 1px solid #D4AF37;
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
        color: #D4AF37 !important;
        opacity: 1 !important;
      }
    }
  }
  .message-func{
    height: 7%;
    border-radius: 50px;
    border: 1px solid #D4AF37;
  }
  .modalForm{
    background-color: black;
    border-radius: 8px;
    transition: all 0.5s ease;
    max-width: 50vw;
    overflow: auto;
    padding: 37px;
    border: 1px solid #D4AF37;
    min-width: 400px;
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
  .hover-text{
    &:hover{
      .three-dot{
        opacity: 1;
      }
    }
  }
  .three-dot{
    opacity: 0;
  }
`