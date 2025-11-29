import styled from "styled-components";

export const StyledNotificationsRoot = styled.section`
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
    h1{
        padding : 20px;
        color : ${({ theme }) =>  `${theme.textColor}`};
        font-size : 30px;
    }
    .noti-list{
      padding : 20px;
      .noti-item{
        margin-bottom : 20px;
        background-color : ${({ theme }) =>  `${theme.primary}`};
        &:hover{
          background-color : ${({ theme }) =>  `${theme.primary}`};
        }
        border-radius : 5px;
        padding : 10px;
        cursor : pointer;
        img{
          width : 40px;
          height : 40px;
          border-radius : 50%;
        }
      }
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
.group{
  .groupItem{
    display: flex;
    justify-content: start;
    align-items: center;
    gap: 10px;
    .group-circle{
      display: flex;
      justify-content: center;
      align-items: center;
      width: 50px;
      height: 50px;
      border-radius: 50%;
      background-color: ${({ theme }) =>  `${theme.primary}`};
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