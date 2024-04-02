import { useState, useLayoutEffect } from "react";
import { NavLink } from "react-router-dom"
import { AiOutlineHome, AiOutlineShoppingCart } from "react-icons/ai"
import { GiCutDiamond, GiWeightLiftingUp } from 'react-icons/gi'
import { BiMessageRoundedError } from 'react-icons/bi'
import { HiMiniUserGroup } from 'react-icons/hi2'
import { RiLogoutCircleRLine } from 'react-icons/ri'
import { ButtonCom } from "./ButtonCom";
import { TextCom } from './TextCom'
import ProfileImg from '../../assets/profileimg.svg'
import Paint from '../../assets/paint.svg'
import { AiFillGold } from "react-icons/ai";
import { StyledLeftColumn } from "../theme";
import { useSelector } from "react-redux";

const LefColumn = () => {
  const userData = useSelector((state) => state.auth.user_data);
  const [dimensions, setDimensions] = useState(0);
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
    // if (!role) return <></>;
    return <TextCom color={'#ffd500'}>{role}</TextCom>
    // if (role === 'Gold') {
    //   return (
    //     <>
    //       <TextCom color={'#D4AF37'} size='18'>{role}</TextCom>
    //       <AiFillGold fill="#ffd500 " />
    //     </>
    //   )
    // } else if (role === 'Diamond') {
    //   return (
    //     <>
    //       <TextCom color={'#D4AF37'} size='18'>{role}</TextCom>
    //       <GiCutDiamond fill="#ffd500 " />
    //     </>
    //   )
    // }
  }
  return (
    <StyledLeftColumn>
      <div className="wrap-first-col h-100">
        <NavLink to={'/profile'} className='w-100'>
          <section className="profile">
            <div className="d-flex justify-content-left align-items-center gap-3" style={{ paddingLeft: '11px' }}>
              <div className="rounded-circle overflow-hidden">
                <img src={userData?.image_1920} alt="" width={75} height={75} />
              </div>
              <div className="d-flex flex-column justify-content-left align-items-left">
                <TextCom color={'#D4AF37'} size='22'>{userData?.name}</TextCom>
                <div className="d-flex justify-content-left align-items-center gap-1">
                  {CheckRole()}
                </div>
              </div>
            </div>
          </section>
        </NavLink>
        {/* ${Number(dimensions) - 173}px  */}
        <section className="menu" style={{ height: `${Number(dimensions) - 173}px` }}>
          <div className="d-flex flex-column justify-content-center align-items-center mt-3">
            <div className="d-flex justify-content-start w-100" style={{ paddingLeft: '12px' }}>
              <TextCom color={'#D4AF37'}>Menu</TextCom>
            </div>
            <div className='menu-tab'>
              <NavLink to={'/app'} className='w-100'>
                <ButtonCom icon={<AiOutlineHome size={23} />} className='menu-tab p-3'>Home</ButtonCom>
              </NavLink>
            </div>
            <div className='menu-tab'>
              <NavLink to={'/app/training-center'} className='w-100'>
                <ButtonCom icon={<GiWeightLiftingUp size={23} />} className='menu-tab p-3'>Training Center</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink to={'/app/shop'} className='w-100'>
                <ButtonCom icon={<AiOutlineShoppingCart size={23} />} className='menu-tab p-3'>Shop</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink className='w-100'>
                <ButtonCom icon={<img src={Paint} alt="" className="img-fluid" width={23} />} className='menu-tab p-3'>Theme</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink className='w-100'>
                <ButtonCom icon={<BiMessageRoundedError size={23} />} className='menu-tab p-3'>About Us</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink to={'/app/terms_condition'} className='w-100'>
                <ButtonCom icon={<BiMessageRoundedError size={23} />} className='menu-tab p-3'>Terms&Condition</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink to={'/app/privacy_policy'} className='w-100'>
                <ButtonCom icon={<BiMessageRoundedError size={23} />} className='menu-tab p-3'>Privacy Policy</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink to={'/app/upgrade-member-plan'} className='w-100'>
                <ButtonCom icon={<HiMiniUserGroup size={23} />} className='menu-tab p-3'>Member Plans</ButtonCom>
              </NavLink>
            </div>
            <div className="menu-tab">
              <NavLink to={'/app/logout'} className='w-100'>
                <ButtonCom icon={<RiLogoutCircleRLine size={23} />} className='menu-tab p-3'>Logout</ButtonCom>
              </NavLink>
            </div>

          </div>

        </section>
      </div>
    </StyledLeftColumn>
  )
}
export { LefColumn }