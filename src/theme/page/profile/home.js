import styled from "styled-components";

export const StyledProfileHome = styled.section`

.banner{
  border-radius: 8px;
  overflow: hidden;
  height: 100px;
}
.profile-info{
  background-color: black;
  padding: 32px;
  padding-top: 25px;
  border-radius: 10px;
  margin-top: -15px;
  /* z-index: ; */
  .profile-img{
    img{
      border-radius: 50%;
    }
  }
  .parent-setting{
    position: relative;
    .setting{
      position: absolute;
      left: -10px;
      background-color: #D4AF37;
      height: 0;
      overflow: hidden;
      padding: 0px;
      border-radius: 8px;
      transition: all 0.7s ease;
    }
    /* transition: all 0.7s ease; */

    &:hover{
      .setting{
        height: 50px;
        
      }
    }
  }
}
.news-feed{
  background-color: black;
  padding: 32px;
  border-radius: 10px;
  margin-top: 10px;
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
`