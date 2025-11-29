import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { StyledShopRatings } from "../../theme"
import { useState, useLayoutEffect, useEffect } from "react";
import { TextCom, CheckMediaWidth, ShopHeader, ButtonCom, RightSideChatActivity } from "../../component"
import { useDispatch } from "react-redux";
import { getAllShopList, getAllShopPostList, getShopReviews } from "../../store/shop/shopSlice";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { FaArrowLeftLong } from "react-icons/fa6";
import { useTheme } from "styled-components";

const TextWithToggle = ({ text, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const renderText = () => {
    if (isExpanded || text.length <= maxLength) {
      return text;
    }
    return text.substring(0, maxLength) + '...';
  };

  return (
    <div>
      <TextCom size={18} color="black">{renderText()}</TextCom>
      {text.length > maxLength && (
        <div className="d-flex align-items-center justify-content-end">
        <button onClick={toggleExpand} style={{backgroundColor : "transparent", border : 'none'}}>
          {isExpanded ? 'See Less' : 'See More'}
        </button>
        </div>
      )}
    </div>
  );
};



const ShopRatings = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()
  const { partnerID, shopID } = useParams();
  const [shopPost, setShopPost] = useState([])
  const [shopDetails, setShopDetails] = useState({})
  const [shopReviews, setShopReviews] = useState([])
  const stars = Array.from({ length: 5 });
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
      console.log('resShop.payload.', resShop.payload.data)
      setShopDetails(resShop.payload.data)
    }
  }
  async function fetchShopReviews() {
    const obj = {
      filters: `[('shop_id','=',${shopID})]`,
      offset: 0,
      limit: 0,
      order: "create_date desc"
    }
  
    const resShop = await dispatch(getShopReviews(obj));
    if (resShop.payload.isFullFilled) {
      console.log('shop reviews', resShop.payload.data)
      setShopReviews(resShop.payload.data.results)
    }
  }
  useEffect(() => {
    console.log('location', location)
    CallApi()
    fetchShopDetails()
    fetchShopReviews()
  }, [])

  


  return (
    <StyledShopRatings>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shopdetail">
              <Link to={'/app/shop'} className='back-button'>
                <FaArrowLeftLong />
                <span>Back</span>
              </Link>
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={theme.textColor} size={24}>{shopDetails.results && shopDetails.results.length > 0 ? shopDetails.results[0].name : ""}'s Ratings</TextCom>
              </div>
              <div className="items-list mt-4">
                <div className="container-fluid">
                  <div className="d-flex gap-3 align-items-center justify-content-between">
                    <div className="d-flex flex-column align-items-center">
                      <TextCom size={60} color={theme.textColor}>{shopDetails.results && shopDetails.results.length > 0 ? shopDetails.results[0].rate_count : ""}</TextCom>
                      <TextCom size={20} color={theme.textColor}>out of 5</TextCom>
                    </div>
                    <div className="">
                      <div className="d-flex align-items-center gap-2 justify-content-between mb-1">
                        <div className="d-flex align-items-center gap-1 justify-content-end" style={{width : '75px'}}>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                        </div>
                        <div style={{ width: '150px', backgroundColor: '#939393', borderRadius: '5px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${(shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].five_star) : 0) / (shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].total_rate_user_count) : 0) * 100}%`,
                              backgroundColor: theme.textColor,
                              height: '5px',
                              transition: 'width 0.5s'
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2 justify-content-between mb-1">
                        <div className="d-flex align-items-center gap-1 justify-content-end" style={{width : '75px'}}>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          
                        </div>
                        <div style={{ width: '150px', backgroundColor: '#939393', borderRadius: '5px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${(shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].four_star) : 0) / (shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].total_rate_user_count) : 0) * 100}%`,
                              backgroundColor: theme.textColor,
                              height: '5px',
                              transition: 'width 0.5s'
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2 justify-content-between mb-1">
                        <div className="d-flex align-items-center gap-1 justify-content-end" style={{width : '75px'}}>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                        
                        </div>
                        <div style={{ width: '150px', backgroundColor: '#939393', borderRadius: '5px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${(shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].three_star) : 0) / (shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].total_rate_user_count) : 0) * 100}%`,
                              backgroundColor: theme.textColor,
                              height: '5px',
                              transition: 'width 0.5s'
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2 justify-content-between mb-1">
                        <div className="d-flex align-items-center gap-1 justify-content-end" style={{width : '75px'}}>
                          <ImStarFull size={12} color={theme.textColor}/>
                          <ImStarFull size={12} color={theme.textColor}/>
                    
                        </div>
                        <div style={{ width: '150px', backgroundColor: '#939393', borderRadius: '5px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${(shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].two_star) : 0) / (shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].total_rate_user_count) : 0) * 100}%`,
                              backgroundColor: theme.textColor,
                              height: '5px',
                              transition: 'width 0.5s'
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center gap-2 justify-content-between mb-1">
                        <div className="d-flex align-items-center gap-1 justify-content-end " style={{width : '75px'}}>
                          <ImStarFull size={12} color={theme.textColor}/>
                       
                        </div>
                        <div style={{ width: '150px', backgroundColor: '#939393', borderRadius: '5px', overflow: 'hidden' }}>
                          <div
                            style={{
                              width: `${(shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].one_star) : 0) / (shopDetails.results && shopDetails.results.length > 0 ? Number(shopDetails.results[0].total_rate_user_count) : 0) * 100}%`,
                              backgroundColor: theme.textColor,
                              height: '5px',
                              transition: 'width 0.5s'
                            }}
                          ></div>
                        </div>
                      </div>
                      <div className="d-flex justify-content-end">
                        <TextCom size={16} color={theme.textColor}>{shopDetails.results && shopDetails.results.length > 0 ? shopDetails.results[0].total_rate_user_count : ""} ratings</TextCom>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4">
                      
                        {
                          shopReviews && shopReviews.length > 0 ? 
                          shopReviews.map((item, index) => {
                            return (
                              <div className="p-3 bg-color mb-3" key={index}>
                              <div className="d-flex align-items-center justify-content-between mb-2">
                              <div className="d-flex gap-2 align-items-center">
                                <img src="$" width={50} height={50} style={{objectFit:"cover" , borderRadius : '50%'}} />
                                <TextCom size={20} color="black">{item.partner_id.name}</TextCom>
                              </div>
                              <div className="d-flex align-items-center gap-1 justify-content-end">
                                {/* <ImStarFull size={17} color="white"/>
                                <ImStarFull size={17} color="white"/>
                                <ImStarFull size={17} color="white"/>
                                <ImStarFull size={17} color="white"/>
                                <ImStarEmpty size={17} color="white"/> */}
                                {
                                  stars.map((_,index) => {
                                    if(index+1 <= item.count){
                                      return <ImStarFull size={17} color={theme.textColor}/>
                                    }else{
                                      return <ImStarEmpty size={17} color={theme.textColor}/>
                                    }
                                  })
                                  
                                }
                              </div>
                            </div> 
                            <TextWithToggle text={item.shop_review ? item.shop_review : ''} maxLength={100} />
                            </div>
                            )
                          })
                          :
                        <TextCom size={20}>No Reviews</TextCom>
                        }
                        
                        
                        
                      {/* <div className="p-3 bg-color">
                        <div className="d-flex align-items-center justify-content-between mb-2">
                          <div className="d-flex gap-2 align-items-center">
                            <img src="$" width={50} height={50} style={{objectFit:"cover" , borderRadius : '50%'}} />
                            <TextCom size={20} color="black">Name</TextCom>
                          </div>
                          <div className="d-flex align-items-center gap-1 justify-content-end">
                            <ImStarFull size={17} color="white"/>
                            <ImStarFull size={17} color="white"/>
                            <ImStarFull size={17} color="white"/>
                            <ImStarFull size={17} color="white"/>
                            <ImStarEmpty size={17} color="white"/>
                          </div>
                        </div>
                        
                        <TextWithToggle text={'Love the product but the shipping seems way too expensive. Love the product but the shipping seems way too expensive. Love the product but the shipping seems way too expensive. Love the product but the shipping seems way too expensive. Love the product but the shipping seems way too expensive.'} maxLength={100} />
                      </div> */}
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

    </StyledShopRatings>
  )
}
export { ShopRatings }