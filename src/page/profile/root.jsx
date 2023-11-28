import { useEffect, useLayoutEffect, useState } from "react"
import { Outlet, redirect } from "react-router-dom"
import { FaRegBell } from "react-icons/fa"
import { AiOutlineSearch, AiOutlineQuestionCircle } from "react-icons/ai"
import { GiCutDiamond } from 'react-icons/gi'
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaCarRear } from "react-icons/fa6";
import { IoMusicalNotes } from "react-icons/io5";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { LefColumn, ButtonCom, CheckMediaWidth, TextCom } from "../../component";
import { StyledProfileRoot } from "../../theme";
import MyanmarFlag from '../../../assets/myanmarflag.svg'
import bmiImage from '../../../assets/bmiImage.svg'
import AungAung from '../../../assets/aungaung.svg'
import { BiRightArrowAlt } from "react-icons/bi";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import { AiOutlineHome } from "react-icons/ai";
{/* <FaCarRear /> */ }
{/* <IoMusicalNotes /> */ }
export async function loader() {
  const checkLoggedIn = localStorage.getItem('token')
  console.log('checkLoggedIn :>> ', checkLoggedIn);
  if (checkLoggedIn === null) {
    return redirect('/')
  }
  return null;
}

const ProfileRoot = () => {
  const [dimensions, setDimensions] = useState(0);

  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])
  const FriendInfo = ({ img, name, online }) => {
    return (
      <div className="d-flex justify-content-between align-items-center mx-3 mb-3">
        <div className="d-flex justify-content-start align-items-center gap-3">
          <img src={img} alt="" />
          <TextCom color={'#D4AF37'}>{name}</TextCom>
        </div>
        <div className={`${online ? 'green' : 'red'}`}></div>
      </div>
    )
  }
  return (
    <StyledProfileRoot>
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
          <div className={`${CheckMediaWidth() ? 'col-md-3' : 'col-md-2'} position-relative`}>
            <LefColumn />
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-7'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>

            <Outlet />

          </div>

          <div className={`col-md-3`}>
            <div className="right-side">

              <section className="Blogs">
                <div className="container-fluid">
                  <TextCom color={'#D4AF37'} align={'left'} className={'mb-3'}>Blogs</TextCom>
                  <div className="row">
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<IoMusicalNotes size={40} />} className='min-w-120'>Media</ButtonCom>
                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<FaCarRear size={40} />} className='min-w-120'>Travel</ButtonCom>
                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<PiBowlFood size={40} />} className='min-w-120'>Food</ButtonCom>
                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<RiBook2Line size={40} />} className='min-w-120'>Religions</ButtonCom>
                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<MdOutlineComputer size={40} />} className='min-w-120'>Tech</ButtonCom>
                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<PiPaintBrushDuotone size={40} />} className='min-w-120'>Art</ButtonCom>
                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-2`}>
                      <ButtonCom icon={<ImNewspaper size={40} />} className='min-w-120'>News</ButtonCom>
                    </div>

                  </div>
                </div>
              </section>
              {/* ${Number(dimensions) - 270}px  */}
              <section className="Friends" style={{ height: `${Number(dimensions) - `${CheckMediaWidth() ? 350 : 300}`}px` }}>
                <div className="d-flex justify-content-between align-items-center mx-3 my-3">
                  <TextCom color={'#D4AF37'} className={'mb-3'} size={'20'}>Friends</TextCom>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <TextCom color={'#D4AF37'} size={'20'}>See all</TextCom>
                    <BiRightArrowAlt fill="#D4AF37" size={25} />
                  </div>
                </div>
                <div className="friend-list">
                  {FriendInfo({ img: AungAung, name: 'Aung Aung', online: 'online' })}
                  {FriendInfo({ img: AungAung, name: 'Aung Aung' })}
                  {FriendInfo({ img: AungAung, name: 'Aung Aung' })}
                </div>
                <div className="break"></div>
                <div className="d-flex justify-content-between align-items-center mx-3 my-3">
                  <TextCom color={'#D4AF37'} className={'mb-3'} size={'20'}>Messages</TextCom>
                  <div className="d-flex justify-content-center align-items-center mb-3">
                    <TextCom color={'#D4AF37'} size={'20'}>See all</TextCom>
                    <BiRightArrowAlt fill="#D4AF37" size={25} />
                  </div>
                </div>
                <div className="group">
                  <div className="groupItem mx-3 mb-3">
                    <div className="group-circle">
                      <HiMiniUserGroup size={30} />
                    </div>
                    <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                      <TextCom color={'#D4AF37'} size={'18'}>Diamond Weight Loss</TextCom>
                      <TextCom color={'#D4AF37'}>Hi all</TextCom>
                    </div>
                  </div>

                  <div className="groupItem mx-3 mb-3">
                    <div className="group-circle">
                      <HiMiniUserGroup size={30} />
                    </div>
                    <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                      <TextCom color={'#D4AF37'} size={'18'}>Old Friends</TextCom>
                      <TextCom color={'#D4AF37'}>Lets Workout</TextCom>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>

        </div>
      </div>
    </StyledProfileRoot>
  )
}
export { ProfileRoot }