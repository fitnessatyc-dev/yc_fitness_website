import { useState } from "react";
import { RightSideChatActivity, ShopItemDetailCard, TextCom } from "../../component"
import { StyledShopItemDetail } from "../../theme"
import { FaArrowUp } from "react-icons/fa";
import { TbHomePlus } from "react-icons/tb";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { AiFillMessage } from "react-icons/ai";

const ShopItemDetail = () => {
  const [changeStar, setChangeStar] = useState(false)
  return (
    <StyledShopItemDetail>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shop-item-detail">
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={'#D4AF37'} size={24}>Shop</TextCom>
              </div>
              <div className="mt-4 d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'} className='fw-bold' size={22}>Kyaw Gyis' Shop</TextCom>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-color cursor-pointer" onClick={() => setChangeStar((prev) => !prev)}>
                    {
                      changeStar ?
                        <ImStarFull size={24} />
                        :
                        <ImStarEmpty size={24} />
                    }
                  </div>
                  <div className="bg-color">
                    <AiFillMessage size={24} />
                  </div>
                  <div className="bg-color">
                    <FaArrowUp size={24} />
                  </div>
                  <div className="d-flex justify-content-center align-items-center gap-2 bg-color">
                    <TbHomePlus size={24} />
                    <TextCom >Rent</TextCom>
                  </div>
                </div>
              </div>
              <ShopItemDetailCard />
            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
      </div>
    </StyledShopItemDetail>
  )
}

export { ShopItemDetail }