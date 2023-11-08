import { NavLink, Outlet, redirect, useLocation } from "react-router-dom"
import { FaRegBell } from "react-icons/fa"
import { AiOutlineSearch, AiOutlineHome, AiOutlineQuestionCircle, AiOutlineShoppingCart } from "react-icons/ai"
import { GiCutDiamond, GiWeightLiftingUp } from 'react-icons/gi'
import { BiMessageRoundedError } from 'react-icons/bi'
import { HiMiniUserGroup } from 'react-icons/hi2'
import { RiLogoutCircleRLine } from 'react-icons/ri'

import { ButtonCom, CheckMediaWidth, TextCom } from "../../component";
import { StyledFeedRoot } from "../../theme";
import MyanmarFlag from '../../../assets/myanmarflag.svg'
import ProfileImg from '../../../assets/profileimg.svg'
import Paint from '../../../assets/paint.svg'
import bmiImage from '../../../assets/bmiImage.svg'
import { useEffect, useLayoutEffect, useState } from "react"



export async function loader() {
  const checkLoggedIn = localStorage.getItem('token')
  console.log('checkLoggedIn :>> ', checkLoggedIn);
  if (checkLoggedIn === null) {
    return redirect('/')
  }
  return null;
}

const FeedRoot = () => {
  const [dimensions, setDimensions] = useState(0);
  const [hideRightSide, setHideRightSide] = useState(false)
  const location = useLocation();
  const [matches, setMatches] = useState(false);

  useEffect(()=>{
    if (location.pathname === '/app/become-a-trainer' 
    || location.pathname === '/app/upgrade-member-plan' 
    || location.pathname === '/app/ump-1'
    || location.pathname === '/app/ump-2'
    || location.pathname === '/app/ump-3'
    || location.pathname === '/app/ump-4'
    || location.pathname === '/app/ump-5'
    || location.pathname === '/app/ump-6'
    || location.pathname === '/app/ump-7'
    || location.pathname === '/app/ump-8'
    || location.pathname === '/app/ump-9'
    ) {
      setHideRightSide(true)
    }else{
      setHideRightSide(false)
    }
  },[location])

useEffect(()=>{
  const query = `(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px)`;
  const media = window.matchMedia(query);
  if (media.matches !== matches) {
      setMatches(media.matches);
  }
  const listener = () => setMatches(media.matches);
  window.addEventListener('resize', listener);
  return () => window.removeEventListener('resize', listener);
},[])

  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])

  return (
    <StyledFeedRoot>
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
              <ButtonCom icon={<AiOutlineSearch fill="#D4AF37" size={30} />} className={'transparent'} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="w-100 d-flex justify-content-end align-items-center gap-3">
              <FaRegBell fill="#D4AF37" size={30} />
              <img src={MyanmarFlag} alt="" className="img-fluid" style={{ maxWidth: '10%' }} />
              <TextCom color='white'>Logo</TextCom>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid overflow-hidden">
        <div className="row">
          <div className={`${matches ? 'col-md-3':'col-md-2'} position-relative`}>
            <div className="wrap-first-col">
              <section className="profile">
                <div className="d-flex justify-content-left align-items-center gap-3" style={{paddingLeft:'11px'}}>
                  <div className="rounded-circle overflow-hidden">
                    <img src={ProfileImg} alt="" width={75} height={75} />
                  </div>
                  <div className="d-flex flex-column justify-content-left align-items-left">
                    <TextCom color={'#D4AF37'} size='22'>Mg Mya</TextCom>
                    <div className="d-flex justify-content-left align-items-center gap-1">
                      <TextCom color={'#D4AF37'} size='18'>Diamond</TextCom>
                      <GiCutDiamond fill="#b9f2ff " />
                    </div>
                  </div>
                </div>
              </section>
              <section className="menu" style={{ height: `${Number(dimensions) - 173}px ` }}>
                <div className="d-flex flex-column justify-content-center align-items-center mt-3">
                <div className="d-flex justify-content-start w-100" style={{paddingLeft:'12px'}}>
                <TextCom color={'#D4AF37'}>Menu</TextCom>
                </div>
                  <div className='menu-tab'>
                    <NavLink to={'/app'}  className='w-100'>
                      <ButtonCom icon={<AiOutlineHome size={23}/>} className='menu-tab p-3'>Home</ButtonCom>
                    </NavLink>
                  </div>
                  <div className='menu-tab'>
                    <NavLink to={'/app/training-center'}  className='w-100'>
                      <ButtonCom icon={<GiWeightLiftingUp size={23} />} className='menu-tab p-3'>Training Center</ButtonCom>
                    </NavLink>
                  </div>
                  <div className="menu-tab">
                    <NavLink  className='w-100'>
                      <ButtonCom icon={<AiOutlineShoppingCart size={23} />} className='menu-tab p-3'>Shop</ButtonCom>
                    </NavLink>
                  </div>
                  <div className="menu-tab">
                    <NavLink  className='w-100'>
                      <ButtonCom icon={<img src={Paint} alt="" className="img-fluid" width={23} />} className='menu-tab p-3'>Theme</ButtonCom>
                    </NavLink>
                  </div>
                  <div className="menu-tab">
                    <NavLink  className='w-100'>
                      <ButtonCom icon={<BiMessageRoundedError  size={23}/>} className='menu-tab p-3'>About Us</ButtonCom>
                    </NavLink>
                  </div>
                  <div className="menu-tab">
                    <NavLink  className='w-100'>
                      <ButtonCom icon={<HiMiniUserGroup  size={23}/>} className='menu-tab p-3'>Member Plans</ButtonCom>
                    </NavLink>
                  </div>
                  <div className="menu-tab">
                    <NavLink to={'/app/logout'} className='w-100'>
                      <ButtonCom icon={<RiLogoutCircleRLine  size={23}/>} className='menu-tab p-3'>Logout</ButtonCom>
                    </NavLink>
                  </div>

                </div>

              </section>
            </div>
          </div>

          {
            !hideRightSide &&
            <div className={`${matches ? 'col-md-6':'col-md-7'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>

              <Outlet />

            </div>
          }
          {
            !hideRightSide &&
            <div className={`${matches ? 'col-md-3':'col-md-3'}`}>
              <div className="right-side">

                <section className="training-center-info">
                  <TextCom color={'#D4AF37'} align={'center'} className={'mb-3'}>Training Center Info</TextCom>

                  <div className="container-fluid">
                    <div className="row">
                      <div className="col-md-6">
                        <TextCom color={'#D4AF37'} className={'mb-2'}>Member Type :</TextCom>
                        <TextCom color={'#D4AF37'} className={'mb-2'}>Expired Date:</TextCom>
                        <TextCom color={'#D4AF37'} className={'mb-2'}>Workout Type :</TextCom>
                        <TextCom color={'#D4AF37'} className={'mb-2'}>Level :</TextCom>

                      </div>
                      <div className="col-md-6">
                        <div className="d-flex justify-content-left align-items-center gap-2 mb-2">
                          <TextCom color={'#D4AF37'}>Diamond</TextCom>
                          <GiCutDiamond fill="#b9f2ff" />
                          <AiOutlineQuestionCircle fill="#D4AF37" />
                        </div>
                        <TextCom color={'#D4AF37'} className={'mb-2'}>27.11.2023</TextCom>
                        <TextCom color={'#D4AF37'} className={'mb-2'}>Weight Loss</TextCom>
                        <TextCom color={'#D4AF37'} className={'mb-2'}>Professional</TextCom>

                      </div>
                    </div>
                  </div>

                </section>

                <section className="your-body-measurement" style={{ height: `${Number(dimensions) - 270}px ` }}>
                  <TextCom color={'#D4AF37'} align={'center'} className={'mb-3'}>Your Body Measurements</TextCom>
                  <div className="container-fluid mb-3">
                    <div className="row">
                      <div className="mb-4">
                        <div className="d-flex justify-content-start align-items-center gap-4">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Age:</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>27</TextCom>
                        </div>
                        <div className="d-flex justify-content-start align-items-center gap-4">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Height :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>5 ft 10 in</TextCom>
                        </div>
                      </div>

                      <div className="col-md-6 border-color">
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Weight :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>180lb</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Neck :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Calf :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Wrist :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Waist :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>

                      </div>

                      <div className="col-md-6">
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Chest :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Hip :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Shoulders :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Arms :</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                        <div className="user-info">
                          <TextCom color={'#D4AF37'} className={'mb-1'}>Thigh</TextCom>
                          <TextCom color={'#D4AF37'} className={'mb-1'}>1 in</TextCom>
                        </div>
                      </div>
                    </div>
                  </div>



                  <TextCom color={'#D4AF37'}>BMI</TextCom>
                  <img src={bmiImage} alt="" className="img-fluid" />
                  <div className="straightline" />
                  <TextCom color={'#D4AF37'}>Your BMI is normal</TextCom>
                </section>
              </div>
            </div>
          }
          {
            hideRightSide &&
            <div className={`${matches ? 'col-md-9':'col-md-10'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>
              <div style={{paddingRight:'10px',height:'100%'}}>
              <Outlet />
              </div>

            </div>
          }

        </div>
      </div>
    </StyledFeedRoot>
  )
}
export { FeedRoot }