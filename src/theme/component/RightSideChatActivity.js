import styled from "styled-components";

export const StyledRightSideChatActivity = styled.div`

.modalForm{
  background: ${({ theme }) =>  `${theme.primary}`};
    padding: 10px;
    border-radius: 10px;
    // width: 400px;
} 
.right-side{
  /* height: 93.5vh; */
  /* position: fixed; */
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
}
.category-selected{
  button{
    background-color: ${({ theme }) =>  `${theme.primary}`};
  }
  /* border: 10px solid red; */
}
  .Blogs{
    /* height: 40vh; */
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
    .min-w-120{
      min-width: 120px;
    }
  }
  .Friends{
  overflow-y: scroll;
    background-color: ${({ theme }) =>  `${theme.bgColor}`};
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
  background-color: ${({ theme }) =>  `${theme.primary}`};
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
}

.unseen-msg-counter{
  width : 25px;
  height : 25px;
  display : grid;
  place-items : center;
  color : black;
  border-radius : 50%;
  background-color: ${({ theme }) =>  `${theme.primary}`};
}


.hover-func{
  cursor: pointer;
  /* transition: all 0.3s ease-in-out; */
  .comment-func-block{
  transition: all 0.3s ease-in-out;
    overflow: hidden;
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    height: 0;
    z-index : 100;
    position : absolute;
    left : 0;
  }
  &:hover{
    .comment-func-block{
      padding: 10px;
      height: fit-content;
    }
  }
}

.unread-count{
  position : absolute;
  top : -20px;
  right : 0;
  width : 25px;
  height : 25px;
  border-radius : 50%;
  display : grid;
  place-items : center;
  color : white;
}
`