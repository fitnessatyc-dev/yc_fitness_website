import styled from "styled-components";

export const StyledProfileFitness = styled.section`
.banner{
  border-radius: 8px;
  overflow: hidden;
  height: 100px;
}
.pure-modal-backdrop{
background-color: #808080a3;
}
.flex-input{
  display: flex;
    justify-content: start;
    align-items: end;
}
.modalForm{
  border:${({ theme }) =>  `1px solid ${theme.primary}`};
  background-color: black;
  padding: 10px;
  border-radius: 10px;
}
.input-style{
    display: flex;
    /* flex-direction: column; */
    justify-content: center;
    align-items: end;
    gap: 10px;
    width: 65%;
    margin-bottom: 10px;
    border-bottom: ${({ theme }) =>  `1px solid ${theme.primary}`};
    /* margin-bottom: 30px;
    padding-bottom:10px; */
    input{
      color: white;
      border:0;
      background-color: transparent;
      width: 100%;
      &:focus-visible{
        outline: none !important;
      }
      &::placeholder{
        color: ${({ theme }) =>  `${theme.primary} !important`};
        opacity: 1 !important;
      }
    }
  }
.profile-info{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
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
}
.your-body-measurement{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  padding: 15px;
  border-radius: 10px;
  display: block;

}
.cu-display{
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}
.bmi{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  padding: 15px;
  border-radius: 10px;
  margin-left: -15px;
  margin-bottom: 10px;
  .straightline{
      border-right: 3px solid green;
      height: 40px;
      width: fit-content;
      margin-left: 25%;
    }
    .bmi-text{
      margin-left: 15%;
    }
}
.training-center-info{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  margin-bottom: 10px;
  padding: 15px;
  border-radius: 10px;
  margin-left: -15px;

}
.work-history-chart{
  background-color: ${({ theme }) =>  `${theme.bgColor}`};
  margin-bottom: 10px;
  padding: 15px;
  border-radius: 10px;
}
.info{
  .main-group{
    border: ${({ theme }) =>  `1px solid ${theme.primary}`};
    border-radius: 10px;
    padding: 10px;
    height: 400px;
  }
  .workout-information{
    background-color: ${({ theme }) =>  `${theme.primary}`};
    border-radius: 8px;
  }
  .circle{
    width: 100px;
    height: 100px;
    border: ${({ theme }) =>  `5px solid ${theme.primary}`};
    border-radius: 50%;
  }
}
`