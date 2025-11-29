import { useEffect, useLayoutEffect, useState } from "react"
import { Link, Outlet, redirect } from "react-router-dom"
import { FaRegBell } from "react-icons/fa"
import { AiOutlineSearch, AiOutlineQuestionCircle } from "react-icons/ai"
import { GiCutDiamond } from 'react-icons/gi'
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaCarRear } from "react-icons/fa6";
import { IoMusicalNotes } from "react-icons/io5";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { LefColumn, ButtonCom, CheckMediaWidth, TextCom, RightSideChatActivity } from "../../component";
import { StyledProfileRoot } from "../../theme";
import MyanmarFlag from '../../../assets/myanmarflag.svg'
import bmiImage from '../../../assets/bmiImage.svg'
import AungAung from '../../../assets/aungaung.svg'
import { BiRightArrowAlt } from "react-icons/bi";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import { AiOutlineHome } from "react-icons/ai";
import { onMessageListener } from "../../firebase"
import Swal from "sweetalert2"
{/* <FaCarRear /> */ }
import { StyledNotificationsRoot } from '../../theme/page/notifications'
import { getNotis } from "../../store/chat/chatSlice"
import { useDispatch, useSelector } from "react-redux"
import { getAllShopList, setTheme } from "../../store"
import { useTheme } from "styled-components"

const Notifications = () => {
    const dispatch = useDispatch()
    const [dimensions, setDimensions] = useState(0);
    const userData = useSelector((state) => state.auth.user_data);
    const [notis, setNotis] = useState([])
    const [shopList, setShopList] = useState({})
    const currentTheme = useSelector((state) => state.theme.current)
    const theme = useTheme()
    const CallFunc = async () => {
      var obj 
      
        obj = {
          filters: `[('partner_id','=',${userData.partner_id})]`,
          offset: 0,
          limit: 0,
          order: "create_date desc"
        }
      
      const resShop = await dispatch(getAllShopList(obj));
      if (resShop.payload.isFullFilled) {
        console.log('resShop.payload.', resShop.payload.data.results[0].id)
        setShopList(resShop.payload.data.results.length > 0 ? resShop.payload.data.results[0] : {})
      }
      // resShop.payload.data.results
      // console.log(item.partner_id, 'asdf');
    }
    useLayoutEffect(() => {
        function updateSize() {
          setDimensions(window.innerHeight);
        }
        window.addEventListener("resize", updateSize);
        updateSize();
        return () => window.removeEventListener("resize", updateSize);
      }, [])
    

    const fetchNotis = async () => {
        
        const obj = {
            filters: `[('to_user_id','=',${userData?.id})]`,
            // "offset": 3,
            // "limit": 10,
            order: "create_date desc"
          }
        const res = await dispatch(getNotis(obj))
        if(res.payload.isFullFilled){
            setNotis(res.payload.data.results)
        }
        console.log("Notis" , res)
    }

    useEffect(() => {
        fetchNotis()
        CallFunc()
    },[])
  return (
    <StyledNotificationsRoot>
        <div className={`navbar`}>
        <div className="row w-100">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <div className="search">
              <input
                type="text"
                name="search"
                id="search"
                placeholder="Search"
              />
              <ButtonCom icon={<AiOutlineSearch fill={theme.textColor} size={30} />} className={'transparent'} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="w-100 d-flex justify-content-end align-items-center gap-3">
              <select value={currentTheme} onChange={(e) => dispatch(setTheme(e.target.value))} className="theme-select">
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="pink">Pink</option>
              </select>
              <Link to="/notifications"><FaRegBell fill={theme.textColor} size={30} /></Link>
              <img src={MyanmarFlag} alt="" className="img-fluid" style={{ maxWidth: '10%' }} />
              <TextCom color={theme.textColor}>Logo</TextCom>
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid overflow-hidden">
        <div className="row">
          <div className={`${CheckMediaWidth() ? 'col-md-3' : 'col-md-2'} position-relative`}>
            <LefColumn />
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-7'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>
            <h1>Notifications</h1>
            <div className="noti-list">
                {
                    notis && notis.length > 0 ? 
                    notis.map((noti) => {
                      if(noti.model === 'member.social.post'){
                        return (
                            <Link to={`/post/post-detail/${noti.res_id}`} className="noti-item d-flex justify-content-between align-items-center">
                                <div className="d-flex align-items-center gap-2">
                                    <img src={noti.create_uid.image_1920} />
                                    <TextCom color='black'>{noti.message}</TextCom>
                                </div>
                                <TextCom color='black'>{noti.create_date}</TextCom>
                            </Link>
                        )
                      }else if(noti.model.includes("res.partner")){
                        return (
                          <Link to={`/profile/${noti.create_uid.id}/${noti.res_id}`} className="noti-item d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center gap-2">
                                  <img src={noti.create_uid.image_1920} />
                                  <TextCom color='black'>{noti.message}</TextCom>
                              </div>
                              <TextCom color='black'>{noti.create_date}</TextCom>
                          </Link>
                      )
                      }
                      else if(noti.model.includes("member.shop.post")){
                        return (
                          <Link to={`/app/shop/${userData.partner_id}/${shopList.id}/shop-item-detail/${noti.res_id}`} className="noti-item d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center gap-2">
                                  <img src={noti.create_uid.image_1920} />
                                  <TextCom color='black'>{noti.message}</TextCom>
                              </div>
                              <TextCom color='black'>{noti.create_date}</TextCom>
                          </Link>
                      )
                      }
                      else if(noti.model.includes("mail.channel")){
                        return (
                          <Link to={`/message/${noti.res_id}`} className="noti-item d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center gap-2">
                                  <img src={noti.create_uid.image_1920} />
                                  <TextCom color='black'>{noti.message}</TextCom>
                              </div>
                              <TextCom color='black'>{noti.create_date}</TextCom>
                          </Link>
                      )
                      }
                      else{
                        return (
                          <div className="noti-item d-flex justify-content-between align-items-center">
                              <div className="d-flex align-items-center gap-2">
                                  <img src={noti.create_uid.image_1920} />
                                  <TextCom color='black'>{noti.message}</TextCom>
                              </div>
                              <TextCom color='black'>{noti.create_date}</TextCom>
                          </div>
                        )
                      }
                    })
                    :
                    <TextCom color='white'>No notifications found</TextCom>
                }
                
            </div>

          </div>

          <div className={`col-md-3`}>
            <RightSideChatActivity />
          </div>

        </div>
      </div>
    </StyledNotificationsRoot>
  )
}

export default Notifications