import styled from "styled-components";

export const StyledaddWater = styled.section`
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
height: 93.5vh;
overflow-y: scroll;
&::-webkit-scrollbar {
    display: none;
}
#banner {
    border-radius: 50%;
    width: 150px;
    height: 150px;
    background: ${({ theme }) =>  `${theme.bgColor}`};
    overflow: hidden;
    backface-visibility: hidden;
    transform: translate3d(0, 0, 0);
}
#banner .fill {
    animation-name: fillAction;
    animation-iteration-count: 1;
    animation-timing-function: cubic-bezier(.2, .6, .8, .4);
    animation-duration: 4s;
    animation-fill-mode: forwards;
}
#banner #waveShape {
    animation-name: waveAction;
    animation-iteration-count: infinite;
    animation-timing-function: linear;
    animation-duration: 0.5s;
    width:300px;
    height: 150px;
    fill: #04ACFF;
}
    .back-button{
  color: ${({ theme }) =>  `${theme.textColor}`};
  display: flex;
  align-items: center;
  gap: 5px;
  margin-bottom: 20px;
}
/* @keyframes fillAction {
    0% {
        transform: translate(0, 10px);
    }
    100% {
        transform: translate(0, 150px);
    }
} */
@keyframes waveAction {
    0% {
        transform: translate(-150px, 0);
    }
    100% {
        transform: translate(0, 0);
    }
}
`