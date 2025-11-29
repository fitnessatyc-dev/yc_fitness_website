import styled from "styled-components";

export const StyledPrivacyAndTerms = styled.div`


background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
height: 100%;
overflow-y:scroll;

&::-webkit-scrollbar {
    display: none;
}
`