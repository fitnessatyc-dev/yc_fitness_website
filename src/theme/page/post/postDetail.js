import styled from "styled-components";

export const StyledPostDetail = styled.div`
height: 93.5vh;
.post-detail{
background-color: ${({ theme }) =>  `${theme.bgColor}`};
border-radius: 4px;
padding: 20px;
padding-top: 30px;
overflow-y: scroll;
height: 100%;
&::-webkit-scrollbar {
    display: none;
}
}
.post{
  width: 100%;
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  padding:17px;
  border-radius: 10px;
  margin-bottom: 10px;
}
.carousel .slide{

  .image-container{
    /* width:25% ; */
    &:not(:first-child){
      margin-left: 10px;
    }
    /* height: 200px; */
    img{
      width: 100%;
      object-fit: contain;
      height: 100%;
    }
  }
}
.text-area{
  width:100%;
  resize: none;
  height: 40px;
   padding: 3px;
   border: 0;
   color: ${({ theme }) =>  `${theme.textInputColor}`};
  border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
  border-radius: 5px;
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  &:focus-visible{
    outline: none;
  }
  textarea{
    border : none !important;
    color : ${({ theme }) =>  `${theme.textInputColor} !important`};
  }

  .text-area__suggestions {
    .text-area__suggestions__list {
      backgroundColor: white;
      border: 1px solid rgba(0,0,0,0.15);
      fontSize: 16;
      color : black;
    }
    .text-area__suggestions__item {
      padding: 5px 15px;
      borderBottom: 1px solid rgba(0,0,0,0.15);
      &focused {
        backgroundColor: '#cee4e5';
      }
    }
  }

}
.comment-sector{
  border: ${({ theme }) =>  `1px solid ${theme.primary}`};
  padding:10px;
  border-radius: 10px;
  min-height: 100px;
  min-width: 400px;
  /* margin-bottom: 10px; */
}
`