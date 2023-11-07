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
  background-color: #D4AF37;
  padding: 10px;
  display: flex;
  justify-content: start;
  align-items: center;
  gap: 8px;
  width: fit-content;
  border-radius: 8px;
  width: 100%;
  .roundImg{
    border-radius: 8px;
  }
}
`