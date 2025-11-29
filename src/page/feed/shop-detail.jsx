import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { StyledShopDetail } from "../../theme"
import { useState, useLayoutEffect, useEffect } from "react";
import { TextCom, CheckMediaWidth, ShopHeader, ButtonCom, RightSideChatActivity } from "../../component"
import { useDispatch } from "react-redux";
import { getAllShopList, getAllShopPostList } from "../../store/shop/shopSlice";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useTheme } from "styled-components";

const TextWithToggle = ({ text, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const renderText = () => {
    if (isExpanded || text?.length <= maxLength) {
      return text;
    }
    return text?.substring(0, maxLength) + '...';
  };

  return (
    <div>
      <TextCom size={18} color={'black'}>{renderText()}</TextCom>
      {text?.length > maxLength && (
        <div className="d-flex align-items-center justify-content-end">
        {/* <button onClick={toggleExpand} style={{backgroundColor : "transparent", border : 'none', color : 'black'}}>
          {isExpanded ? 'See Less' : 'See More'}
        </button> */}
        </div>
      )}
    </div>
  );
};


const ShopDetail = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()
  const { partnerID, shopID } = useParams();
  const [shopPost, setShopPost] = useState([])
  const [shopDetails, setShopDetails] = useState({})
  const theme = useTheme();

  async function CallApi() {
    const obj = {
      filters: `[('partner_id','=',${partnerID})]`,
      offset: 0,
      limit: 10,
      order: "create_date desc"
    }
    let resShopPost = await dispatch(getAllShopPostList(obj))
    setShopPost(resShopPost.payload.data.results)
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
    console.log('location', location)
    CallApi()
    fetchShopDetails()
  }, [])


  return (
    <StyledShopDetail>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shopdetail">
              <Link to={'/app/shop'} className='back-button'>
                    <FaArrowLeftLong />
                    <span>Back</span>
                    </Link>
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={theme.textColor} size={24}>Shop</TextCom>
              </div>
              <ShopHeader ownerName={location?.state?.ownerName} myShop={location?.state?.myShop} functionCall={CallApi} partnerID = {partnerID} shopDetails={shopDetails} fetchShopDetails={fetchShopDetails} />
              <div className="items-list mt-4">
                <div className="container-fluid">
                  <div className="row">
                    {
                      shopPost?.map((item, idx) => (
                        <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0 position-relative`} key={idx}>
                          <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                            <div className="position-relative">
                              <img src={item.media_line[0]?.image} width={100} height={100} style={{ border: '1px solid gray', objectFit: 'contain' }} alt="" />
                              <div className="d-flex position-absolute justify-content-center align-items-center" style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid gray', right: 0, bottom: 10 }}>
                                <TextCom>{item.media_line.length}</TextCom>
                              </div>
                            </div>
                            <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                              {/* <TextCom size={24}>{item?.caption}</TextCom> */}
                              <TextWithToggle text={item?.caption ? item.caption : ''} maxLength={20} />
                              <TextCom>{item.price} {item.currency}</TextCom>
                              <TextCom align={'end'} className='w-100 cursor-pointer' onClick={() => navigate(`/app/shop/${partnerID}/${shopID}/shop-item-detail/${item.id}`, { state: { ...location?.state } })}>View all</TextCom>
                            </div>
                          </div>
                        </div>
                      ))
                    }
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
        {/* <SweetAlert2 {...swalProps}>
          <h5>
            How was your experience getting help with this shop?
          </h5>
          <div>
            <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{ fill: 'gray' }} onClick={() => AddfullStar(0)} />
            <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{ fill: 'gray' }} onClick={() => AddfullStar(1)} />
            <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{ fill: 'gray' }} onClick={() => AddfullStar(2)} />
            <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{ fill: 'gray' }} onClick={() => AddfullStar(3)} />
            <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{ fill: 'gray' }} onClick={() => AddfullStar(4)} />
          </div>
        </SweetAlert2> */}

      </div>

    </StyledShopDetail>
  )
}
export { ShopDetail }