import { StyledFoodBox } from "../theme"
import { ButtonCom } from "./ButtonCom"
import { TextCom } from "./TextCom"

const FoodBox = () => {
  return (
    <StyledFoodBox>
      <div className="food-box">
        <div className="desc">
          <div className="title">
            <TextCom size={18}>A bowl of Rice</TextCom>
          </div>
          <div className="calorie">
          <TextCom size={14}>300 calories</TextCom>

          </div>
        </div>
        <div className="function">
          <ButtonCom>Add</ButtonCom>
        </div>
      </div>
      <hr />
    </StyledFoodBox>
  )
}
export { FoodBox }