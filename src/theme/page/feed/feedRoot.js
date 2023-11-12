import styled from "styled-components";

export const StyledFeedRoot = styled.section`
background-color: #323232;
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
      color: white;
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
.wrap-first-col{
  /* position:fixed; */
  /* width: inherit;
  height: -webkit-fill-available; */
  /* min-height: 100vh; */
  /* height: 100%; */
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
  height: 100%;
  /* position: fixed; */

  .training-center-info{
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
  }
  .your-body-measurement{
  overflow-x: scroll;
    background-color: black;
    border-radius: 5px;
    padding: 10px;
    /* margin-bottom: 10px; */
    &::-webkit-scrollbar {
    display: none;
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
`