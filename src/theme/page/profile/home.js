import styled from "styled-components";

export const StyledProfileHome = styled.section`
.yellow-modalform{
background: ${({ theme }) =>  `${theme.primary}`};
padding: 10px;
border-radius: 10px;
}

.hover-func{
  cursor: pointer;
  /* transition: all 0.3s ease-in-out; */
  .comment-func-block{
  transition: all 0.3s ease-in-out;
    overflow: hidden;
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
    height: 0;
    z-index : 100;
    position : relative;
  }
  &:hover{
    .comment-func-block{
      padding: 10px;
      height: fit-content;
    }
  }
}

.search-box-container{
  width : 100%;
  height : 40px;
  position : relative;
}

.search-box-container input{
  width : 100%;
  height : 100%;
  border-radius : 5px;
  padding-left : 40px;
  background-color : ${({ theme }) =>  `${theme.primary}`};
}

.search-box-container svg{
  position : absolute;
  top : 50%;
  left : 20px;
  transform : translateY(-50%);
}
// .modalForm{
//     padding: 10px;
//     border-radius: 10px;
//     width: 400px;
// }
.news-feed{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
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
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  padding:23px;
  border-radius: 10px;
  margin-bottom: 10px;
}
.profile-shop{
  background-color: ${({ theme }) =>  `${theme.primary}`};
  padding: 10px;
  border-radius: 8px;
}

.photoes-container{
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  max-height: 300px;
  overflow: auto;
  gap: 10px;
}

.photoes-container img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 8px;
}

.saved-post{
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius : 8px;
}
`