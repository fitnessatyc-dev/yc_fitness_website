import { useEffect, useLayoutEffect, useState } from "react"
import { Link, NavLink, Outlet, redirect, useLocation } from "react-router-dom"
import { FaRegBell } from "react-icons/fa"
import { AiOutlineSearch, AiOutlineHome, AiOutlineQuestionCircle, AiOutlineShoppingCart } from "react-icons/ai"
import { GiCutDiamond, GiWeightLiftingUp } from 'react-icons/gi'
import { BiMessageRoundedError } from 'react-icons/bi'
import { HiMiniUserGroup } from 'react-icons/hi2'
import { RiLogoutCircleRLine } from 'react-icons/ri'
import { AiFillGold } from "react-icons/ai";

import { LefColumn, ButtonCom, CheckMediaWidth, TextCom } from "../../component";
import { StyledFeedRoot } from "../../theme";
import MyanmarFlag from '../../../assets/myanmarflag.svg'
import ProfileImg from '../../../assets/profileimg.svg'
import Paint from '../../../assets/paint.svg'
import bmiImage from '../../../assets/bmiImage.svg'
import { useDispatch, useSelector } from "react-redux"
import { onMessageListener } from "../../firebase"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"
import { setTheme } from "../../store"



export async function loader() {
  const checkLoggedIn = localStorage.getItem('token')
  console.log('checkLoggedIn :>> ', checkLoggedIn);
  if (checkLoggedIn === null) {
    return redirect('/')
  }
  return null;
}
const HideRightSideDynamicURL = [
  '/post/post-detail',
  '/app/shop',
  '/app/shopRatings',
  '/app/rentHistory',
  '/app/memberHistory',
]
const HideRightSideURl = [
  '/post/post-detail/',
  '/app/become-a-trainer',
  '/app/upgrade-member-plan',
  '/app/ump-1',
  '/app/ump-2',
  '/app/ump-3',
  '/app/ump-4',
  '/app/ump-5',
  '/app/ump-6',
  '/app/ump-7',
  '/app/ump-8',
  '/app/ump-9',
  '/app/add-food',
  '/app',
  '/app/shop/',
  '/app/shopRatings',
  '/app/shop',
  '/app/search',
  '/app/searchAll',
]
const FeedRoot = () => {
  const userData = useSelector((state) => state.auth.user_data)
  const userLoginData = useSelector((state) => state.auth.userLogin_data?.data?.user || state.auth.userLogin_data?.data?.data?.user)
  const [dimensions, setDimensions] = useState(0);
  const [hideRightSide, setHideRightSide] = useState(false)
  const location = useLocation();
  const theme = useTheme();
  const dispatch = useDispatch();
  const currentTheme = useSelector((state) => state.theme.current)
  useLayoutEffect(() => {
    if (HideRightSideURl.includes(location.pathname) || HideRightSideDynamicURL.includes(location.pathname.split('/').slice(0, -1).join('/')) || HideRightSideDynamicURL.includes(location.pathname.split('/').slice(0, -3).join('/')) || HideRightSideDynamicURL.includes(location.pathname.split('/').slice(0, -2).join('/')) || HideRightSideDynamicURL.includes(location.pathname.split('/').slice(0, -4).join('/'))) {
      setHideRightSide(true)
    }
    else {
      setHideRightSide(false)
    }
  }, [location])
  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])
  const CheckRole = _ => {
    const role = userData?.member_plan_id?.member_type;
    console.log('role', role)
    if (!role) return <></>;
    if (role === 'Gold') {
      return (
        <>
          <TextCom color={theme.textColor} size='18'>{role}</TextCom>
          <AiFillGold fill="#ffd500 " />
        </>
      )
    } else if (role === 'Diamond') {
      return (
        <>
          <TextCom color={theme.textColor} size='18'>{role}</TextCom>
          <GiCutDiamond fill="#ffd500 " />
        </>
      )
    }else{
      return (
        <TextCom color={theme.textColor} size='18'>{role}</TextCom>
      )
    }
  }
  return (
    <StyledFeedRoot>
      <div className={`navbar`}>
        <div className="row w-100">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <div className="search" id="post-search">
              <input
                type="text"
                name="search"
                id="search"
                placeholder="Search"
              />
              <ButtonCom icon={<AiOutlineSearch fill={theme.textColor} size={30} />} />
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
          {/* {
            !hideRightSide &&
            <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-7'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>

              <Outlet />

            </div>
          } */}
          
          {/* {
            hideRightSide &&
            <div className={`${CheckMediaWidth() ? 'col-md-9' : 'col-md-10'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>
              <div style={{ paddingRight: '10px', height: '100%' }}>
                <Outlet />
              </div>
            </div>
          } */}
          <div
            className={`${hideRightSide
              ? CheckMediaWidth() ? 'col-md-9' : 'col-md-10'
              : CheckMediaWidth() ? 'col-md-6' : 'col-md-7'} outlet`}
            style={{
              height: `${Number(dimensions) - 70}px`,
              paddingRight: hideRightSide ? '10px' : '0',
            }}
          >
            <Outlet />
          </div>
          {
            !hideRightSide &&
            <div className={`${CheckMediaWidth() ? 'col-md-3' : 'col-md-3'}`}>
              <div className="right-side">

                <section className="training-center-info">
                  <TextCom color={theme.textColor} align={'center'} className={'mb-3'}>Training Center Info</TextCom>

                  <div className="container-fluid">
                    <div className="row">
                      <div className="col-md-6">
                        <TextCom color={theme.textColor} className={'mb-2'}>Member Type :</TextCom>
                        <TextCom color={theme.textColor} className={'mb-2'}>Expired Date:</TextCom>
                        <TextCom color={theme.textColor} className={'mb-2'}>Workout Type :</TextCom>
                        <TextCom color={theme.textColor} className={'mb-2'}>Level :</TextCom>

                      </div>
                      <div className="col-md-6">
                        <div className="d-flex justify-content-left align-items-center gap-2 mb-2">
                          {CheckRole()}

                          <AiOutlineQuestionCircle fill={theme.textColor} />
                        </div>
                        <TextCom color={theme.textColor} className={'mb-2'}>{userLoginData.member_info?.expired_date?.split(' ')[0]}</TextCom>
                        <TextCom color={theme.textColor} className={'mb-2'}>{userLoginData.main_goal_body_type}</TextCom>
                        <TextCom color={theme.textColor} className={'mb-2'}>{userLoginData.proficient_level}</TextCom>

                      </div>
                    </div>
                  </div>

                </section>
               
                <section className="your-body-measurement" style={{ height: `${Number(dimensions) - 270}px` }}>
                  <TextCom color={theme.textColor} align={'center'} className={'mb-3'}>Your Body Measurements</TextCom>
                  <div className="container-fluid mb-3">
                    <div className="row">
                      <div className="mb-4">
                        <div className="d-flex justify-content-start align-items-center gap-4">
                          <TextCom color={theme.textColor} className={'mb-1'}>Age:</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.age}</TextCom>
                        </div>
                        <div className="d-flex justify-content-start align-items-center gap-4">
                          <TextCom color={theme.textColor} className={'mb-1'}>Height :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.height_ft} ft {userData?.height_in} in</TextCom>
                        </div>
                      </div>

                      <div className="col-md-6 border-color">
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Weight :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.weight} lb</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Neck :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.neck} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Calf :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.calf} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Wrist :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.wrist} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Waist :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.waist} in</TextCom>
                        </div>

                      </div>

                      <div className="col-md-6">
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Chest :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.chest} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Hip :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.hip} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Shoulders :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.shoulders} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Arms :</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.arms} in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={theme.textColor} className={'mb-1'}>Thigh</TextCom>
                          <TextCom color={theme.textColor} className={'mb-1'}>{userData?.thigh} in</TextCom>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ paddingLeft: '12px' }}>
                    <TextCom color={theme.textColor}>BMI</TextCom>
                    <img src={bmiImage} alt="" className="img-fluid" />
                    <div className="straightline" />
                    <TextCom color={theme.textColor}>Your BMI is normal</TextCom>
                  </div>
                </section>
              </div>
            </div>
          }
        </div>
      </div>
    </StyledFeedRoot>
  )
}
export { FeedRoot }