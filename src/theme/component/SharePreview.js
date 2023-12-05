import styled from "styled-components";

export const StyledSharePreview = styled.div`
.modalForm{
    background-color: red;
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
    max-width: 50vw;
    /* overflow-y: scroll; */
    overflow: hidden;
    padding:20px;
    height: 62vh;
    .scrollable{
      overflow-y: scroll;
    height: 50vh;
    &::-webkit-scrollbar {
    display: none;
}
    }
  }
`