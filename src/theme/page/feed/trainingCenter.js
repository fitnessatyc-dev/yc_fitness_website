import styled from "styled-components";

export const StyledTrainingCenter = styled.section`

background-color: black;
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

.hire-a-trainer{
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 15px;
}
/* .circle-div{
  background-color: #D4AF37;
  width: 30px;
  height: 30px;
  padding: 5px;
  border-radius: 50%;
} */
.muscle{
  background-color: #D4AF37;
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
.workout-video{
  height: 100%;
  cursor: pointer;
  background-color: #D4AF37;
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
  background-color: #D4AF37;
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
.tainer-list-modal{
  background: #D4AF37;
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
    background-color: #d4af37;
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
  background-color: #d4af37;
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