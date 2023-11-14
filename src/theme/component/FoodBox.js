import styled from "styled-components";

export const StyledFoodBox = styled.section`
/* margin-top: 8px; */
.food-box{
  display: flex;
  justify-content: space-between;
  align-items: center;
  .desc{
    display: flex;
    flex-direction: column;
  justify-content: start;
  align-items: start;
  /* gap: 0px; */
  }
  .function{
    border: 1px solid;
    border-radius: 8px;
    min-width: 70px;
    button{
      width: 100%;
    border-radius: 8px;
    padding-block: 4px;
    }
  }
}
`