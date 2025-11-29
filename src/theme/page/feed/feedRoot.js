import styled from "styled-components";

export const StyledFeedRoot = styled.section`
background-color: ${({ theme }) =>  `${theme.superbgColor}`};
min-height: 100vh;
overflow-x:hidden;
.outlet{
  padding-right:0;
  padding-left:0;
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
.wrap-first-col{
  /* position:fixed; */
  /* width: inherit;
  height: -webkit-fill-available; */
  /* min-height: 100vh; */
  /* height: 100%; */
}
.profile{
  background-color: ${({ theme }) => `${theme.bgColor}`};
  border-radius: 4px;
  padding: 12px;
  padding-left: 20px;
  margin-bottom: 10px;
}
.menu{
  background-color: ${({ theme }) => `${theme.bgColor}`};
  border-radius: 4px;
  padding: 10px;
  font-size: 20px;
  /* height: ; */
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
}
  .menu-tab{
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    .wrap{
      gap: 15px;
    }
  }
}
.right-side{
  height: 100%;
  /* position: fixed; */

  .training-center-info{
    background-color: ${({ theme }) =>  `${theme.bgColor}`};
    border-radius: 5px;
    padding: 10px;
    margin-bottom: 10px;
    .traing-center-info-text{
      display: flex;
      justify-content: start;
      align-items: center;
      gap: 4px;
    }
  }
  .your-body-measurement{
  overflow-x: scroll;
    background-color: ${({ theme }) =>  `${theme.bgColor}`};
    border-radius: 5px;
    padding: 10px;
    /* margin-bottom: 10px; */
    &::-webkit-scrollbar {
    display: none;
}
    .border-color{
      border-right: ${({ theme }) =>  `1px solid ${theme.primary}`};
    }
    .user-info{
      display: flex;
      justify-content: start;
      align-items: center;
      gap: 5px;
      margin-bottom: 8px;
    }
    .straightline{
      border-right: 3px solid green;
      height: 40px;
      width: fit-content;
      margin-left: 25%;
    }
  }
}

.theme-select{
  background-color : transparent;
  border : ${({ theme }) =>  `1px solid ${theme.textColor}`};
  color : ${({ theme }) =>  `${theme.textColor}`};
  width : 100px;
  border-radius: 5px;
}
`