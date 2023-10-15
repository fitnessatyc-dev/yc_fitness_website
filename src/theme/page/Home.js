import styled from "styled-components";

export const StyledHome = styled.section`
.bg-color{
  position: absolute;
  top: 50%;
  left: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  max-width: 500px;
  width: 100%;
  z-index: 2;
  transform: translate(-250px,-150px);
  .middle-text{
    display: flex;
    flex-direction: column;
    gap:4px;
    justify-content: center;
    align-items: center;
  background: rgba(0, 0, 0, 0.40);
  border-radius: 10px;
  width: 100%;
  }
}

`