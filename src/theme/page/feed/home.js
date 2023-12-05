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
.Post{
  background-color: black;
  border-radius: 4px;
  padding: 20px;
  padding-top: 30px;
  height: 84vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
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
}
.addPost{
  background-color: black;
  padding: 10px 20px;
  border-radius: 8px;
  margin-bottom: 10px;
}
.custom-borderbottom{
  width: 100%;
  border-bottom: 1px solid #D4AF37;
}
`