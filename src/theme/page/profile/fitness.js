import styled from "styled-components";

export const StyledProfileFitness = styled.section`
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
}
.your-body-measurement{
  background-color: black;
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
  background-color: black;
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
  background-color: black;
  margin-bottom: 10px;
  padding: 15px;
  border-radius: 10px;
  margin-left: -15px;

}
.work-history-chart{
  background-color: black;
  margin-bottom: 10px;
  padding: 15px;
  border-radius: 10px;
}
.info{
  .main-group{
    border: 1px solid #D4AF37;
    border-radius: 10px;
    padding: 10px;
    height: 400px;
  }
  .workout-information{
    background-color: #D4AF37;
    border-radius: 8px;
  }
  .circle{
    width: 100px;
    height: 100px;
    border: 5px solid #D4AF37;
    border-radius: 50%;
  }
}
`