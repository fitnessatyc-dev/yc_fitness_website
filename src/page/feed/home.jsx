import React, { useEffect, useLayoutEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { Post } from "../../component";
import { StyledMainHome } from "../../theme";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaCarRear } from "react-icons/fa6";
import { IoMusicalNotes } from "react-icons/io5";
import { LuImagePlus } from "react-icons/lu";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { ButtonCom, CheckMediaWidth, TextCom } from "../../component";
import AungAung from '../../../assets/aungaung.svg'
import { BiRightArrowAlt } from "react-icons/bi";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import ProfileImg from '../../../assets/profileimg.svg'
const FeedHome = () => {
  const [dimensions, setDimensions] = useState(0);
  const location = useLocation()
  const [popup, setpopup] = useState(false)
  const [images, setImages] = React.useState([]);

  console.log('images :>> ', images);
  useEffect(() => {
    location.state ? setpopup(true) : setpopup(false)
    return
  }, [location])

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
    <StyledMainHome>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="d-flex justify-content-between align-items-center gap-2 addPost">
            <img src={ProfileImg} alt="" width={60} height={60}/>
            <div className="custom-borderbottom">
              <TextCom color={'#D4AF37'} size={22} align={'center'} className='mb-1'> What's up today?</TextCom>
            </div>
            <LuImagePlus stroke="#D4AF37" size={35}/>
            </div>
            <div className="Post">
              {
                popup &&
                <div className="alert alert-warning alert-dismissible fade show" role="alert">
                  <strong>{location?.state?.message || 'hello'}</strong>
                  <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setpopup((prev) => !prev)} />
                </div>
              }
              <Post />
              <Post />
              <Post sharepost />
            </div>
          </div>
          <div className={`col-md-4`}>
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
      {/* {location.state.message} */}
    </StyledMainHome>
  )
}
export { FeedHome }