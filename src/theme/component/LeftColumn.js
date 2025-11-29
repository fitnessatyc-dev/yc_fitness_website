import styled from "styled-components";

export const StyledLeftColumn = styled.section`
.wrap-first-col{
  /* position:fixed; */
  /* width: inherit;
  height: -webkit-fill-available; */
  /* min-height: 100vh; */
  /* height: 100%; */
}
.profile{
  background-color: ${({ theme }) => `${theme.bgColor}`};
  border-radius: 4px;
  padding: 12px;
  padding-left: 20px;
  margin-bottom: 10px;
}
.menu{
  background-color: ${({ theme }) => `${theme.bgColor}`};
  border-radius: 4px;
  padding: 10px;
  font-size: 20px;
  /* height: ; */
  overflow-x: scroll;
  &::-webkit-scrollbar {
    display: none;
}
  .menu-tab{
    padding: 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    .wrap{
      gap: 15px;
    }
  }
}
`