import styled from "styled-components";

export const StyledMemberPlanCard = styled.section`
border: 1px solid #D4AF37;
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
  background: #D4AF37;
}

/* Handle on hover */
.pro-cons-list::-webkit-scrollbar-thumb:hover {
  background: #555;
}


}
`