import { useState, useLayoutEffect } from "react";
import { BiRightArrowAlt } from "react-icons/bi";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { IoMusicalNotes } from "react-icons/io5";
import { FaCarRear } from "react-icons/fa6";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import AungAung from '../../assets/aungaung.svg'

import { TextCom } from "./TextCom";
import { ButtonCom } from "./ButtonCom";
import { CheckMediaWidth } from "./CheckMediaWidth";
import { StyledRightSideChatActivity } from "../theme/component/RightSideChatActivity";


const RightSideChatActivity = ({changeCategory = null}) => {
  const [dimensions, setDimensions] = useState(0);
  const [activeTab,setActiveTab] = useState(null)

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
  const ChangeCategory = (val)=>{
    if(changeCategory === null) return
    activeTab === val ? setActiveTab('home') : setActiveTab(val)
    changeCategory(activeTab === val ? 'home' : val)
  }
  const checkActiveOrnot = (val)=>{
    if(changeCategory === null) return

   return activeTab === val ? 'category-selected' : ''
  }
  return (
    <StyledRightSideChatActivity>
      <div className="right-side">
        <section className="Blogs px-4">
          <div className="container-fluid">
            <TextCom color={'#D4AF37'} align={'left'} className={'mb-3'}>Blogs</TextCom>
            <div className="row">
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('music')}  mb-2`}  onClick={()=>ChangeCategory('music')}>
                <ButtonCom icon={<IoMusicalNotes size={40} />} className='min-w-120'>Media</ButtonCom>
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('travel')} mb-2`}  onClick={()=>ChangeCategory('travel')}>
                <ButtonCom icon={<FaCarRear size={40} />} className='min-w-120'>Travel</ButtonCom>
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('food')} mb-2`}  onClick={()=>ChangeCategory('food')}>
                <ButtonCom icon={<PiBowlFood size={40} />} className='min-w-120'>Food</ButtonCom>
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('religion')} mb-2`}  onClick={()=>ChangeCategory('religion')}>
                <ButtonCom icon={<RiBook2Line size={40} />} className='min-w-120'>Religions</ButtonCom>
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('tech')} mb-2`}  onClick={()=>ChangeCategory('tech')}>
                <ButtonCom icon={<MdOutlineComputer size={40} />} className='min-w-120'>Tech</ButtonCom>
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('art')} mb-2`}  onClick={()=>ChangeCategory('art')}>
                <ButtonCom icon={<PiPaintBrushDuotone size={40} />} className='min-w-120'>Art</ButtonCom>
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} ${checkActiveOrnot('news')} mb-2`}  onClick={()=>ChangeCategory('news')}>
                <ButtonCom icon={<ImNewspaper size={40} />} className='min-w-120'>News</ButtonCom>
              </div>

            </div>
          </div>
        </section>
        {/* ${Number(dimensions) - 270}px  */}
        <section className="Friends px-4" style={{ height: `${Number(dimensions) - `${CheckMediaWidth() ? 330 : 300}`}px` }}>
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
    </StyledRightSideChatActivity>
  )
}
export { RightSideChatActivity }