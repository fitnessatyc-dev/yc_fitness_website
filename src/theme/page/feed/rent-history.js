import styled from "styled-components";

export const StyledRentHistory = styled.div`
.shopdetail{
  background-color: black;
  border-radius: 4px;
  padding: 27px;
  padding-top: 30px;
  height: 93.5vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  }
  .bg-color{
    background-color: #D4AF37;
    padding: 8px;
    border-radius: 8px;

  }
  .one-item-list{
    background-color: #D4AF37;
    padding: 10px;
    border-radius: 8px;
    margin-bottom: 12px;
    height: 94%;
  }
}
.addFullStar {
  fill: #D4AF37;
}
.pure-modal-backdrop{
left: -55px;
}

.rent-history-table-container{
  width : 100%;
  table{
    width : 100%;
    border-collapse: separate; 
    border-spacing: 0px 10px;
    th,td{
      color : white;
      text-align : center;
    }
    tbody{
      tr{
        background-color :  #D4AF37;
        border-radius : 10px;
        td{
          padding : 10px 0;
          margin : 5px 0;
          &:first-child{
            border-top-left-radius : 10px;
            border-bottom-left-radius : 10px;
          }
          &:last-child{
            border-top-right-radius : 10px;
            border-bottom-right-radius : 10px;
          }
        }
      }
    }
  }
}



`