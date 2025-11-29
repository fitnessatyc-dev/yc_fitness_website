import styled from "styled-components";

export const StyledMainHome = styled.div`
/* background-color: black;
  border-radius: 4px;
  padding: 20px;
  padding-top: 30px; */
  /* height: 100%;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  } */
  /* HTML: <div class="loader"></div> */
.loader {
  width: 50px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: 
    radial-gradient(farthest-side,#ffa516 94%,#0000) top/8px 8px no-repeat,
    conic-gradient(#0000 30%,#ffa516);
  -webkit-mask: radial-gradient(farthest-side,#0000 calc(100% - 8px),#000 0);
  animation: l13 1s infinite linear;
}
@keyframes l13{ 
  100%{transform: rotate(1turn)}
}
.Post{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  border-radius: 4px;
  padding: 27px;
  padding-top: 30px;
  height: 84vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  }
}

.addPost{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  padding: 15px 25px;
  border-radius: 8px;
  margin-bottom: 10px;
  overflow-x : auto;
  /* width */
  &::-webkit-scrollbar {
    height: 7px;
  }

  /* Track */
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
  }

  /* Handle */
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) =>  `${theme.primary}`};
  }
}
.addPost-searchAll{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  padding: 15px 25px;
  border-radius: 8px;
  
}
.custom-borderbottom{
  width: 70%;
  border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
}

.search{
  display : flex;
  align-items : center;
  justify-content : center;
  gap : 20px;
  input{
    height : 40px;
    width : 230px;
    border-radius : 5px;
    background-color : transparent;
    border : ${({ theme }) =>  `2px solid ${theme.primary}`};
    color : ${({ theme }) =>  `${theme.primary}`};
    padding : 0 5px;
  }
  button{
    height : 40px;
    border-radius : 5px;
    background-color : transparent;
    border : ${({ theme }) =>  `2px solid ${theme.primary}`};
  }
}
.hover-func{
  cursor: pointer;
  position : relative;
  .comment-func-block{
  transition: all 0.3s ease-in-out;
    overflow: hidden;
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    height: 0;
    z-index : 100;
    position : absolute;
    left : 50%;
    transform : translateX(-50%);
    p{
      white-space : nowrap;
    }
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
.accounts-list-container{
  display : flex;
 
  
  gap: 10px;
  padding-bottom : 10px;
  
  .account{
    // padding : 10px;
    width : 130px;
    flex-shrink : 0;
    border-radius : 5px;
    background-color : ${({ theme }) =>  `${theme.primary}`};
    padding-bottom : 5px;
    .profile{
      width : 100%;
      height : 100px;
      border-top-left-radius : 5px;
      border-top-right-radius : 5px;
      border-bottom-right-radius : 0px;
      border-bottom-left-radius : 0px;
    }
    .name{
      color : black;
      font-size : 14px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width : 60px;
      overflow : hidden;
    }
  } 
}

.accounts-list-container-all{
    display : grid;
    grid-template-columns : 1fr 1fr 1fr 1fr 1fr;
}

.carousel.carousel-slider .control-arrow{
  background-color : ${({ theme }) =>  `${theme.primary}`};
}

.carousel .carousel-status{
  right : 25px;
}
`