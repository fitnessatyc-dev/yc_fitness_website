import styled from "styled-components";

export const StyledProfileHome = styled.section`
.modalForm{
  background: #D4AF37;
    padding: 10px;
    border-radius: 10px;
    width: 400px;
}
.news-feed{
  background-color: black;
  padding: 32px;
  border-radius: 10px;
  .friends{
    display: flex;
    gap: 20px;
    .friend{
      display: flex;
      justify-content: center;
      align-items: start;
      flex-direction: column;
      gap: 8px;
    }
  }
}
.post{
  width: 100%;
  border: 1px solid #D4AF37;
  padding:23px;
  border-radius: 10px;
  margin-bottom: 10px;
}
.profile-shop{
  background-color: #D4AF37;
  padding: 10px;
  border-radius: 8px;
}
`