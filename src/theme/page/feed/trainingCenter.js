import styled from "styled-components";

export const StyledTrainingCenter = styled.section`

background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
height: 100%;
overflow-y:scroll;
&::-webkit-scrollbar {
    display: none;
}
.video-controll{
  width: 500px;
    position: absolute;
    top: 0;
    left: 52px;
    z-index: 99999999999999;
    transform: translate(-50%, -50%);
}

.modalForm{
  background : ${({ theme }) =>  `${theme.primary}`};
  padding: 10px;
  border-radius: 10px;
}

.hire-a-trainer{
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 15px;
}
/* .circle-div{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  width: 30px;
  height: 30px;
  padding: 5px;
  border-radius: 50%;
} */
.muscle{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  display: flex;
  justify-content: center;
  align-items: center;
  width: 40px;
  height: 40px;
  padding: 5px;
  border-radius: 8px;
}
.workout-video-block{
  display: flex;
  gap: 13px;

}

.workout-name{
  width: 100px;             
  white-space: nowrap;       
  overflow: hidden;          
  text-overflow: ellipsis;
}

.workout-info-trigger{
  cursor : pointer;
}

.workout-vd-play {
  cursor : pointer;
}
.workout-video{
  height: 100%;
  // cursor: pointer;
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 10px;
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 8px;
  width: fit-content;
  border-radius: 8px;
  width: 100%;
  &:active{
    animation: fade-in 0.8s cubic-bezier(0.2, 0.78, 0.8, 0.58) forwards;
  }
  @keyframes fade-in {
  0% {
    opacity: 0;
  }
  100% {   
    opacity: 1;
  }
}
.roundImg{
  border-radius: 8px;
}
}
.workout-function{
  cursor: pointer;
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 10px;
  /* display: flex;
  justify-content: start;
  align-items: center; */
  /* gap: 8px; */
  width: fit-content;
  min-width: 40px;
  border-radius: 8px;
  /* width: 100%; */
  &:active{
    animation: fade-in 0.8s cubic-bezier(0.2, 0.78, 0.8, 0.58) forwards;
  }
  @keyframes fade-in {
  0% {
    opacity: 0;
  }
  100% {   
    opacity: 1;
  }
}
}

.workout-info-modal{
  max-width : 400px;
}
.tainer-list-modal{
  background: ${({ theme }) =>  `${theme.primary}`};
    padding: 10px;
    border-radius: 10px;
    width: 400px;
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
.count-bubble{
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

.member-card{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 20px;
  border-radius: 10px;
  margin-bottom: 20px;
}

.member-card h2{
  text-align: center;
  font-size: 20px;
}
.member-card h1{
  text-align: center;
  font-size: 40px;
  font-weight: 600;
  margin: 20px 0;
}
`