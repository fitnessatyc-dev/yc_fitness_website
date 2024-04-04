import styled from "styled-components";

export const StyledMainHome = styled.div`
/* background-color: black;
  border-radius: 4px;
  padding: 20px;
  padding-top: 30px; */
  /* height: 100%;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  } */
  /* HTML: <div class="loader"></div> */
.loader {
  width: 50px;
  aspect-ratio: 1;
  border-radius: 50%;
  background: 
    radial-gradient(farthest-side,#ffa516 94%,#0000) top/8px 8px no-repeat,
    conic-gradient(#0000 30%,#ffa516);
  -webkit-mask: radial-gradient(farthest-side,#0000 calc(100% - 8px),#000 0);
  animation: l13 1s infinite linear;
}
@keyframes l13{ 
  100%{transform: rotate(1turn)}
}
.Post{
  background-color: black;
  border-radius: 4px;
  padding: 27px;
  padding-top: 30px;
  height: 84vh;
  overflow-y:scroll;
  &::-webkit-scrollbar {
      display: none;
  }
}

.addPost{
  background-color: black;
  padding: 15px 25px;
  border-radius: 8px;
  margin-bottom: 10px;
}
.custom-borderbottom{
  width: 70%;
  border-bottom: 1px solid #D4AF37;
}
`