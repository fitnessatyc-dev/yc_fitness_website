import styled from "styled-components";

export const StyledWorkout = styled.section`
background-color: black;
border-radius: 4px;
padding: 20px;
padding-top: 30px;
height: 93.5vh;
overflow-y: scroll;
.workout-tab{
  .tab-button{
    color: #D4AF37;
  }
}
.workout-video{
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
`