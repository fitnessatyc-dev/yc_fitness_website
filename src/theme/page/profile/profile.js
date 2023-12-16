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