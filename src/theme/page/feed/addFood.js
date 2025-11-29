import styled from "styled-components";

export const StyledAddFood = styled.section`

/* padding: 20px;
padding-top: 30px; */
height: 93.5vh;
overflow-y: scroll;
&::-webkit-scrollbar {
    display: none;
}
.trackfood,.log-everything,.main-table{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
}
.main-calc-calories{
  position: absolute;
  bottom: 0;
}
.fats,.protein,.carbs{
  min-width: 60px;
}
.fats{
  .animation-line{
    position: absolute;
    border: ${({ theme }) =>  `2px solid ${theme.primary}`};
    width: 50%;
    top: -1px;
    /* height: 2px; */
  }
}
.protein{
  .animation-line{
    position: absolute;
    border: ${({ theme }) =>  `2px solid ${theme.primary}`};
    width: 20%;
    top: -1px;
  }
}
.carbs{
  .animation-line{
    position: absolute;
    border: ${({ theme }) =>  `2px solid ${theme.primary}`};
    width: 80%;
    top: -1px;
  }
}
.baseline{
  border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
  width: 100%;
  /* height: 10px; */
  position: relative;
}
.log-everything{
height: 100%;
.the-list{
  padding:20px;
  background-color: ${({ theme }) =>  `${theme.primary}`};
border-radius: 4px;

  /* height: 100%; */
  overflow-y: scroll;
  &::-webkit-scrollbar {
    display: none;
}
.search{
  /* background-color: #E8E9E8; */
    display: flex;
    border-radius: 3px;
    padding: 4px 8px 0px;
    border-bottom: 1px solid black;
    margin-bottom: 10px;
    input{
      color: black;
      border:0;
      background-color: transparent;
      width: 100%;
      &:focus-visible{
        outline: none !important;
      }
      &::placeholder{
        
        opacity: 1 !important;
      }
    }
}
}
}
.main-table{
.quantityButton{
  border:1px solid black;
  border-radius: 1px;
  width: fit-content;
  gap:5px;
  .bd-r{
    border-radius: 0px;
    border-right: 1px solid black;
  }
  .bd-l{
    border-radius: 0px;

    border-left: 1px solid black;
  }
}
}
.deleteButton{
  cursor: pointer;
  border: 1px solid black;
  border-radius:8px;
  padding: 5px 14px 5px 14px;
}
.saveButton{
display: flex;
justify-content: space-between;
align-items: center;
padding:5px 14px 5px 14px;
margin-top: 10px;
.wrap{
  gap: 10px !important;
}
}

.modalForm {
    ${({ theme }) =>  `${theme.bgColor}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    max-width: 50vw;
    /* overflow-y: scroll; */
    // overflow: auto;
    padding: 37px;
    // height: 92vh;
    .scrollable {
      overflow: auto;
      // height: 70vh;
      &::-webkit-scrollbar {
        display: none;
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
    background-color: ${({ theme }) =>  `${theme.primary}`};
    width: fit-content;
    border-radius: 50%;
    padding: 2px;
    z-index: 30;
    cursor: pointer;
  }
    .cross-sign {
    position: absolute;
    top: 10px;
    right: 10px;
    background-color: ${({ theme }) =>  `${theme.primary}`};
    width: fit-content;
    border-radius: 50%;
    padding: 2px;
    z-index: 30;
    cursor: pointer;
  }
.back-button{
  color: ${({ theme }) =>  `${theme.textColor}`};
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 20px;
}
`