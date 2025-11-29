import styled from "styled-components";

export const StyledCreatePost = styled.div`
  .modalForm {
    background-color: black;
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    max-width: 50vw;
    /* overflow-y: scroll; */
    // overflow: auto;
    padding: 37px;
    height: 92vh;
    .scrollable {
      overflow: auto;
      height: 70vh;
      &::-webkit-scrollbar {
        display: none;
      }
    }
    .custom-border {
      border: ${({ theme }) => `1px solid ${theme.primary}`};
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
      border-bottom: ${({ theme }) => `1px solid ${theme.primary}`};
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
      border: ${({ theme }) => `1px solid ${theme.primary}`};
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
      border-bottom: ${({ theme }) => `var(--size) solid ${theme.primary}`};
      top: 15%;
      opacity: 0;
    }

    .custom-select::after {
      border-left: var(--size) solid transparent;
      border-right: var(--size) solid transparent;
      border-top: ${({ theme }) => `var(--size) solid ${theme.primary}`};
      top: 45%;
      opacity: 0;
    }
    .CheckBgColor {
      background-color: ${({ theme }) => `${theme.primary}`};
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
      background-color: ${({ theme }) => `${theme.primary}`};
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
  .pure-modal-backdrop {
    background-color: #808080ba;
    overflow-y: scroll;
    &::-webkit-scrollbar {
      display: none;
    }
  }
  .pure-modal {
    max-width: 100%;
    width: auto;
  }
  .cross-sign {
    position: absolute;
    top: 2%;
    right: 2%;
    background-color: ${({ theme }) => `${theme.primary}`};
    width: fit-content;
    border-radius: 50%;
    padding: 2px;
    z-index: 30;
    cursor: pointer;
  }
`;
