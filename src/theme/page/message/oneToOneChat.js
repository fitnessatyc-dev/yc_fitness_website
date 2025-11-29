import styled from "styled-components";

export const StyledOneToOneChat = styled.div`
  background: ${({ theme }) =>  `${theme.bgColor}`};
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
    border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
    background-color: ${({ theme }) =>  `${theme.bgColor}`};
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .sent-msg {
    background: ${({ theme }) =>  `${theme.primary}`};
    padding: 6px;
    border-radius:10px;
  }
  .receive-msg{
    border: ${({ theme }) =>  `1px solid ${theme.textColor}`};
    border-radius: 10px;
    padding: 6px;
    p{
        color: ${({ theme }) =>  `${theme.textColor}`};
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
    border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
    /* margin-bottom: 30px;
    padding-bottom:10px; */
    input{
      color: ${({ theme }) =>  `${theme.textInputColor}`};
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
  .message-func{
    height: 7%;
    border-radius: 50px;
    border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  }
  .small-padding{
    padding: 20px !important;
  }
  .modalForm{
    background-color: ${({ theme }) =>  `${theme.bgColor}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    max-width: 50vw;
    overflow : unset;
    padding: 37px;
    border: ${({ theme }) =>  `1px solid ${theme.primary}`};
    min-width: 400px;
    position : fixed;
    left : 50%;
    top : 50%;
    transform : translate(-50%,-50%);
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
      color : ${({ theme }) =>  `${theme.primary}`};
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

.image-preview-container{
  position : fixed;
  bottom : 60px;
  left:20px;
}

.image-preview-container img, .image-preview-container video{
  width : 100px;
  height : 100px;
  object-fit : cover;
}

.file-select{
  position : relative;
  cursor : pointer;
}

.file-select input{
  // width : 1px;
  // height : 1px;
  display : none;
  position : absolute;
  left:0;
}
.typing-block{
  position : absolute;
  bottom : 80px;
  left : 50%;
  transform : translateX(-50%);
  color : ${({ theme }) =>  `${theme.primary}`};
}

.chat-medias{
  display : grid;
  grid-template-columns : 1fr 1fr 1fr;
  max-height : 300px;
  overflow-y : auto;
  overflow-x : clip;
}

.chat-medias .image{
margin : 0 !important;
}

.chat-medias-item{
  width : 100%;
  height: 100px;
  object-fit : cover;

}
.image {
  width: 100px;
  height : 100px;
  // width : 100%;
  // height : 100px;
  object-fit : cover;
  cursor: pointer;
  transition: transform 0.3s ease;
}

.full-screen {
  transform: scale(1.5);
}

/* Overlay background */
.overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.8);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

/* Full screen image container */
.full-screen-container {
  position: fixed;
  width: 90vw;
  height: 90vh;
  text-align: center;
}

/* Full screen image */
.full-screen-image {
  width: 100%;
  height: 100%;
  // position: absolute;
  // left: 50%;
  // top: 50%;
  // transform: translate(-50%, -50%);
  object-fit: contain;
}

/* Close button */
.close-btn {
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  font-size: 20px;
  cursor: pointer;
  padding: 0px 8px;
  border-radius: 50%;
}

.close-btn:hover {
  background-color: rgba(0, 0, 0, 0.8);
}

.blocked-users-modal{
  position : fixed;
  top : 40px;
  left : 50%;
  transform : translateX(-50%);
  width : 400px;
  border : ${({ theme }) =>  `2px solid ${theme.primary}`};
  padding : 10px 20px 20px 20px;
  border-radius : 10px;
}

.chat-request-prompt{
  border : ${({ theme }) =>  `2px solid ${theme.primary}`};
  padding : 20px;
  position : fixed;
  bottom : 0;
  width : 100%;
  left : 0;
}

.msg-react-trig-container{
  position : relative;
}

.msg-react-trig{
  width : 30px;
  height : 30px;
  border-radius : 50%;
  display : grid;
  place-items : center;
  border : ${({ theme }) =>  `1px solid ${theme.textColor}`};
}

.msg-react-icons{
  position : absolute;
  top : -50px;
  
  padding : 10px;
  border-radius : 10px;
  background-color : ${({ theme }) =>  `${theme.primary}`};
  display : flex;
  gap : 10px;
}

.msg-react-icons.left{
  right : 0;
}
.msg-react-icons.right{
  left : 0;
}

.reacted-list-icon{
  padding : 5px;
  border-radius : 5px;
  background-color : gray;
}

.reacted-list-icon.active{
  background-color : ${({ theme }) =>  `${theme.primary}`};
}

.reacted-user{
  display : flex;
  align-items : center;
  justify-content : space-between;
}

.reacted-user-profile{
  display : flex;
  align-items : center;
  gap : 10px;
}

.reacted-user-profile img{
  width : 30px;
  height : 30px;
  border-radius : 50%;
}

.reacted-user-profile p{
  color : ${({ theme }) =>  `${theme.primary}`};
}

.reply-msg-block{
  top : -60px;
  left : 20px;
  padding : 10px;
  background-color : ${({ theme }) =>  `${theme.primary}`};
  border-radius : 10px;
  display : flex;
  align-items : center;
  gap : 10px;
}

.parent-msg-block{
  padding : 5px 10px;
  background-color: ${({ theme }) => {
  const hex = theme.primary.replace("#", "");
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, 0.5)`; // 0.5 = 50% opacity
}};
  border-radius : 10px;
  display : flex;
  gap : 10px;
}

.parent-msg-block img{
  width : 80px;
  height : 80px;
  border: 1px solid white;
  object-fit : cover;
}

.parent-msg-block p{
// color : black;
}

.text-area textarea{
    color : ${({ theme }) =>  `${theme.textColor} !important`};
    border : none !important;
    outline : none !important;
    }

.highlighted {
  animation: flash 2s ease;
  background-color: rgba(212, 175, 55, 0.3);
  border-radius: 8px;
}

@keyframes flash {
  0% { background-color: rgba(212, 175, 55, 0.5); }
  100% { background-color: transparent; }
}

.edit-chat-modal{
  overflow : initial !important;
}

.date-separator{
  text-align: center;
  margin: 10px 0;
  font-size: 14px;
  font-weight: bold;
  color: gray;
}

.msg-timestamp{
  text-align : right;
  font-size : 12px;
  color : ${({ theme }) =>  `${theme.textColor} !important`};
}

.msg-status{
  color : ${({ theme }) =>  `${theme.textColor} !important`};
  font-size : 12px;
}

.msg-status.error{
  color : red;
}

.react-clicked {
  animation: pop 0.3s ease-in-out;
}

@keyframes pop {
  0% { transform: scale(0.6); opacity: 0.6; }
  70% { transform: scale(1.2); opacity: 1; }
  100% { transform: scale(1); }
}

.react-trig-animate {
  animation: pop 0.3s ease-in-out;
  pointer-events : none;
}

@keyframes pop {
  0% { transform: scale(0.6); opacity: 0.4; }
  70% { transform: scale(1.5); opacity: 1; }
  100% { transform: scale(1); }
}

.react-count{
width :15px;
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

.record-btn, .stop-record-btn{
  border : none;
  background : transparent;
  padding : 0 20px;
}

.audio-message-container{
  position : fixed;
  bottom : 50px;
  left:20px;
  display : flex;
  align-items : center;
  gap : 10px;
}

.audio-message-container-btn{
  border : none;
  background : transparent;
  position : absolute;
  top : -10px;
  right : -10px;
}

`