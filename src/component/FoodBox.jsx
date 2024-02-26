import { StyledFoodBox } from "../theme"
import { ButtonCom } from "./ButtonCom"
import { TextCom } from "./TextCom"

const FoodBox = ({ item, itx, submitBtn }) => {
  return (
    <StyledFoodBox>
      <div className="food-box">
        <div className="desc">
          <div className="title">
            <TextCom size={18}>{item.name}</TextCom>
          </div>
          <div className="calorie">
            <TextCom size={14}>{item.cal} Cal</TextCom>

          </div>
        </div>
        <div className={`function ${item?.selected === true && 'd-none'}`} onClick={() => submitBtn(item, itx)}>
          <ButtonCom>Add</ButtonCom>
        </div>
      </div>
      <hr />
    </StyledFoodBox>
  )
}
export { FoodBox }