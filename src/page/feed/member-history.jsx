import { useLocation, useNavigate, useParams } from "react-router-dom";
import { StyledRentHistory } from "../../theme"
import { useState, useLayoutEffect, useEffect } from "react";
import { TextCom, CheckMediaWidth, ShopHeader, ButtonCom, RightSideChatActivity } from "../../component"
import { useDispatch } from "react-redux";
import { getAllShopList, getAllShopPostList, getHistory, getShopReviews } from "../../store/shop/shopSlice";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { useTheme } from "styled-components";

const MemberHistory = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()
  const { partnerID, shopID } = useParams();
  const [history, setHistory] = useState([])
  const [filter, setFilter] = useState('latest')
  const stars = Array.from({ length: 5 });
  const theme = useTheme();

  
  async function fetchHistory() {
    setHistory([])
    const order = filter === 'latest' ? 'desc' : 'asc'
    const obj = {
      filters: `[('request_type','=','plan'),('partner_id','=',${partnerID}),('state','in',('confirm','expired'))]`,
      offset: 0,
      limit: 0,
      order: `create_date ${order}`
    }
  
    const resShop = await dispatch(getHistory(obj));
    if (resShop.payload.isFullFilled) {
      console.log('shop history', resShop.payload.data)
      setHistory(resShop.payload.data.results)
    }
  }
  useEffect(() => {
  
    fetchHistory()
  }, [filter])

  


  return (
    <StyledRentHistory>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shopdetail">
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={theme.textColor} size={24}>Member History</TextCom>
              </div>
              
              <div>
                <select onChange={(e) => setFilter(e.target.value)} style={{backgroundColor : "transparent", color : `${theme.textColor}`, border : `2px solid ${theme.primary}`}} className="rounded p-1 my-3">
                  <option value='latest' style={{color : "black"}}>Latest</option>
                  <option value='oldest' style={{color : "black"}}>Oldest</option>
                </select>
              </div>

              <div className="rent-history-table-container">
                <table>
                  <thead>
                    <tr>
                      <th style={{color : `${theme.textColor}`}}>Member Level</th>
                      <th style={{color : `${theme.textColor}`}}>Duration</th>
                      <th style={{color : `${theme.textColor}`}}>Start Date</th>
                    </tr>
                  </thead>
                  <tbody>
                  {
                      history && history.length > 0 ? 
                      history.map((history,index) => {
                        return ( 
                          <tr>
                            <td style={{color : `${theme.textColor}`}}>{history.member_plan_id.member_type}</td>
                            <td style={{color : `${theme.textColor}`}}>{history.duration_id.name}</td>
                            <td style={{color : `${theme.textColor}`}}>{history.date}</td>
                          </tr>
                        )
                      })
                      :
                      <TextCom color={theme.textColor} size={20}>No History</TextCom>
                    }
                  </tbody>
                </table>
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

    </StyledRentHistory>
  )
}
export { MemberHistory }