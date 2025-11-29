import styled from "styled-components";

export const StyledMemberPlanCard = styled.section`
border: ${({ theme }) =>  `1px solid ${theme.primary}`};
border-radius: 10px;
.pro-cons-list::-webkit-scrollbar {
  width: 5px;
}

/* Track */
.pro-cons-list::-webkit-scrollbar-track {
  background: #f1f1f1;
}

/* Handle */
.pro-cons-list::-webkit-scrollbar-thumb {
  background: ${({ theme }) => `${theme.primary}`};
}

/* Handle on hover */
.pro-cons-list::-webkit-scrollbar-thumb:hover {
  background: #555;
}


}
`