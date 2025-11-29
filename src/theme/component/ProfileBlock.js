import styled from "styled-components";

export const StyledProfileBlock = styled.div`
margin-bottom: 10px;
transition: all 0.5s ease;
.banner{
  position: relative;
  border-radius: 8px;
  overflow: hidden;
  height: 100px;
  transition: all 0.9s ease-in-out;
  .overlay-bgimg{
    cursor: pointer;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 2;
    background-color: gray;
    opacity: 0;
  }
  &:hover{
    .overlay-bgimg{
      opacity: 0.9;
    }
  }
}
.profile-info{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  padding: 32px;
  padding-top: 25px;
  border-radius: 10px;
  margin-top: -15px;
  /* z-index: ; */
  .profile-img{
    position: relative;
    img{
      border-radius: 50%;
    }
    .overlay-profileimg{
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 50%;
    width: 100%;
    height: 100%;
    z-index: 2;
    background-color: gray;
    opacity: 0;
    }
    &:hover{
    .overlay-profileimg{
      opacity: 0.9;
    }
  }
  }
  .parent-setting{
    position: relative;
    .setting{
      position: absolute;
      left: -10px;
      background-color: ${({ theme }) =>  `${theme.primary}`};
      height: 0;
      overflow: hidden;
      padding: 0px;
      border-radius: 8px;
      transition: all 0.7s ease;
    }
    /* transition: all 0.7s ease; */

    &:hover{
      .setting{
        height: 50px;
        
      }
    }
  }
  .input-name-func-block{
    position: relative;
    .input-style{
      display: flex;
      
      /* flex-direction: column; */
      justify-content: center;
      align-items: center;
      gap: 10px;
      width: 100%;
      border: ${({ theme }) =>  `1px solid ${theme.primary}`};
      /* margin-bottom: 30px; */
      padding: 4px;
      border-radius: 10px;
      background-color: ${({ theme }) =>  `${theme.bgColor}`};
      padding: 8px;
      /* padding-bottom:10px; */
      input{
        color: ${({ theme }) =>  `${theme.textColor}`};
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
    .profile-name-function-block{
      position: absolute;
      right: -100px;
      top: 0;
      .tick-border,.cross-border{
        background: ${({ theme }) =>  `${theme.bgColor}`};
        width: fit-content;
        padding: 8px;
        border-radius: 10px;
        border: ${({ theme }) =>  `1px solid ${theme.primary}`};
        cursor: pointer;
        transition: background 0.2s ease-in-out;
        
      }
    }
  }
  .input-bio-func-block{
    position: relative;
    .input-style{
      display: flex;
      /* flex-direction: column; */
      justify-content: center;
      align-items: center;
      gap: 10px;
      width: 100%;
      border: ${({ theme }) =>  `1px solid ${theme.primary}`};
      /* margin-bottom: 30px; */
      padding: 4px;
      border-radius: 10px;
      background-color: ${({ theme }) =>  `${theme.bgColor}`};
      padding: 8px;
      /* padding-bottom:10px; */
      input{
        color: ${({ theme }) =>  `${theme.textColor}`};
        border:0;
        background-color: transparent;
        width: 100%;
        &:focus-visible{
          outline: none !important;
        }
        &::placeholder{
          color: ${({ theme }) =>  `${theme.primary}`};
          opacity: 1 !important;
        }
      }
    }
    .profile-name-function-block{
      position: absolute;
      right: -100px;
      top: 0;
      cursor: pointer;
      .tick-border,.cross-border{
        background: ${({ theme }) =>  `${theme.bgColor}`};
        width: fit-content;
        padding: 8px;
        border-radius: 10px;
        border: ${({ theme }) =>  `1px solid ${theme.primary}`};
        cursor: pointer;
        transition: background 0.2s ease-in-out;
        
      }
    }
  }
}
.hoverEff{
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  background: gray;
  opacity: 0.5;
  z-index: 2;
}
.file_upload {
   opacity: 0.0;
   cursor: pointer;

   /* IE 8 */
   -ms-filter: "progid:DXImageTransform.Microsoft.Alpha(Opacity=0)";

   /* IE 5-7 */
   filter: alpha(opacity=0);
 
   /* Netscape or and older firefox browsers */
   -moz-opacity: 0.0;

   /* older Safari browsers */
   -khtml-opacity: 0.0;

   position: absolute;
   top: 0;
   left: 0;
   bottom: 0;
   right: 0;
   width: 100%;
   height:100%;
}

.green{
  width: 8px;
  height: 8px;
  background-color: green;
  border-radius: 50%;
}
.red{
  width: 8px;
  height: 8px;
  background-color: red;
  border-radius: 50%;
}
@media(max-width:1121px) {
  .changeDirection {
    flex-direction: column;
  }
}
`