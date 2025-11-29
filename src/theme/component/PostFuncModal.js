import styled from "styled-components";

export const StyledPostFuncModal = styled.div`
 .modalForm{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    transition: all 0.5s ease;
    min-width: 500px;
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