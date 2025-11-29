import { useEffect, useState } from "react";
import { RightSideChatActivity, ShopHeader, ShopItemDetailCard, TextCom } from "../../component"
import { StyledShopItemDetail } from "../../theme"
import { FaArrowUp } from "react-icons/fa";
import { TbHomePlus } from "react-icons/tb";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { AiFillMessage } from "react-icons/ai";
import SweetAlert2 from "react-sweetalert2";
import { Link, useLocation, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useTheme } from "styled-components";

const ShopItemDetail = () => {
  const shopItemData = useSelector((state) => state.shopSlice.getAllShopPostList_data.data.results);
  const { partnerID, shopItemID } = useParams();
  const location = useLocation();
  const [shopDetails, setShopDetails] = useState({})
  const theme = useTheme();

  const ShowSpecificShopList = () => {
    console.log('first')
    for (let i = 0; i < shopItemData.length; i++) {
      if (shopItemData[i].id == shopItemID) {
        console.log('first',shopItemData[i])
        return <ShopItemDetailCard data={shopItemData[i]} />;
      }
    }
  }
  async function fetchShopDetails() {
    const obj = {
      filters: `[('id','=',${shopID})]`,
      offset: 0,
      limit: 0,
      order: "create_date desc"
    }
  
    const resShop = await dispatch(getAllShopList(obj));
    if (resShop.payload.isFullFilled) {
      // console.log('resShop.payload.', resShop.payload.data)
      setShopDetails(resShop.payload.data)
    }
  }
  useEffect(() => {
    fetchShopDetails()
  },[])
  return (
    <StyledShopItemDetail>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shop-item-detail">
              <Link to={'/app/shop'} className='back-button'>
                <FaArrowLeftLong />
                <span>Back</span>
              </Link>
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={theme.textColor} size={24}>Shop</TextCom>
              </div>
              {/* <ShopHeader ownerName={location?.state?.ownerName} partnerID={partnerID} /> */}
              {ShowSpecificShopList()}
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