import styled from "styled-components";

export const StyledProfileRoot = styled.section`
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
.profile{
  background-color: black;
  border-radius: 4px;
  padding: 12px;
  padding-left: 20px;
  margin-bottom: 10px;
}
.menu{
  background-color: black;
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
  /* height: 93.5vh; */
  /* position: fixed; */
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
}
  .Blogs{
    /* height: 40vh; */
    background-color: black;
    border-radius: 5px;
    padding: 10px;
    margin-bottom: 10px;
    .traing-center-info-text{
      display: flex;
      justify-content: start;
      align-items: center;
      gap: 4px;
    }
    .min-w-120{
      min-width: 120px;
    }
  }
  .Friends{
  overflow-y: scroll;
    background-color: black;
    border-radius: 5px;
    height: 100%;
    /* padding: 10px; */
    /* margin-bottom: 10px; */
    &::-webkit-scrollbar {
    display: none;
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
.break{
  height: 1px;
  background-color:#D4AF37;
}
    .border-color{
      border-right: 1px solid #D4AF37;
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
      background-color: #D4AF37;
    }
  }
}
`