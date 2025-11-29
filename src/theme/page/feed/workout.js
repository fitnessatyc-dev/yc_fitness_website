import styled from "styled-components";

export const StyledWorkout = styled.section`
background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
height: 93.5vh;
overflow-y: scroll;
.video-controll{
  width: 500px;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 99999999999999;
    transform: translate(-50%, -50%);
}
.workout-tab{
  .tab-button{
    color: ${({ theme }) =>  `${theme.textColor}`};
  }
}
.workout-video{
  cursor: pointer;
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
.pure-modal{
  width: unset
}

.back-button{
  color: ${({ theme }) =>  `${theme.textColor}`};
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 20px;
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
  .workout-info-modal{
  max-width : 400px;
  background: #D4AF37;
    padding: 10px;
    border-radius: 10px;
}
`