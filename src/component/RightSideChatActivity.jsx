import { useState, useLayoutEffect, useEffect } from "react";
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
import PureModal from 'react-pure-modal';
import { widthSizeChecker } from "./widthSizeChecker";
import { TextCom } from "./TextCom";
import { ButtonCom } from "./ButtonCom";
import { CheckMediaWidth } from "./CheckMediaWidth";
import { StyledRightSideChatActivity } from "../theme/component/RightSideChatActivity";
import { getCheckFriendList } from "../store";
import { useDispatch, useSelector } from "react-redux";
import { callAllChannel } from "../store/chat/chatSlice";
import { Link } from "react-router-dom";


const RightSideChatActivity = ({changeCategory = null}) => {
  const dispatch = useDispatch()
  const userData = useSelector((state) => state.auth.user_data);
  const [dimensions, setDimensions] = useState(0);
  const [activeTab,setActiveTab] = useState(null)
  const [friendList,setFriendList] = useState([])
  const [friendListsModal,setFriendListModal] = useState(false)
  const [groupList,setGroupList] = useState([])
  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])
  const friendListFunc = async ()=>{
    const res = await dispatch(getCheckFriendList(userData.id))
    setFriendList(res.payload.data.results)
  }
  const allChatList = async ()=>{
    const res = await dispatch(callAllChannel())
    const obj = [...res.payload.channels]
    console.log('results',obj)
    setGroupList(obj.reverse())
  }
  useEffect(()=>{
    friendListFunc()
    allChatList()
  },[])
  const FriendInfo = ({ img, name, online,item }) => {
    console.log('item',item)
    return (
      <Link to={`/profile/${item.id}/${item.partner_id}`} className="cursor-pointer d-flex justify-content-between align-items-center mx-3 mb-3">
        <div className="d-flex justify-content-start align-items-center gap-3">
          <img src={img}  width={50}  style={{borderRadius:'50%'}} alt="" />
          <TextCom color={'#D4AF37'}>{name}</TextCom>
        </div>
        <div className={`${online ? 'green' : 'red'}`}></div>
      </Link>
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
            <div className="row d-flex justify-content-center">
              <div className="d-flex justify-content-between align-items-center">
              <div className={`${checkActiveOrnot('music')} w-auto mb-2`}  onClick={()=>ChangeCategory('music')}>
                <ButtonCom icon={<IoMusicalNotes size={40} />} className={`min-w-120  `}>Media</ButtonCom>
              </div>
              <div className={`${checkActiveOrnot('travel')} w-auto mb-2`}  onClick={()=>ChangeCategory('travel')}>
                <ButtonCom icon={<FaCarRear size={40} />} className='min-w-120'>Travel</ButtonCom>
              </div>
              </div>
              <div className="d-flex justify-content-between align-items-center">
              <div className={`${checkActiveOrnot('food')} w-auto mb-2`}  onClick={()=>ChangeCategory('food')}>
                <ButtonCom icon={<PiBowlFood size={40} />} className='min-w-120'>Food</ButtonCom>
              </div>
              <div className={`${checkActiveOrnot('religion')} w-auto mb-2`}  onClick={()=>ChangeCategory('religion')}>
                <ButtonCom icon={<RiBook2Line size={40} />} className='min-w-120'>Religions</ButtonCom>
              </div>
              </div>
              <div className="d-flex justify-content-between align-items-center">

              <div className={`${checkActiveOrnot('tech')} w-auto mb-2`}  onClick={()=>ChangeCategory('tech')}>
                <ButtonCom icon={<MdOutlineComputer size={40} />} className='min-w-120'>Tech</ButtonCom>
              </div>
              <div className={`${checkActiveOrnot('art')} w-auto mb-2`}  onClick={()=>ChangeCategory('art')}>
                <ButtonCom icon={<PiPaintBrushDuotone size={40} />} className='min-w-120'>Art</ButtonCom>
              </div>
              </div>
              <div className="d-flex justify-content-between align-items-center">

              <div className={`${checkActiveOrnot('news')} w-auto mb-2`}  onClick={()=>ChangeCategory('news')}>
                <ButtonCom icon={<ImNewspaper size={40} />} className='min-w-120'>News</ButtonCom>
              </div>
              </div>

            </div>
          </div>
        </section>
        
        {/* ${Number(dimensions) - 270}px  */}
        <section className={`Friends px-4 ${!widthSizeChecker(1440) ? 330 : 1000}`} style={{ height: `${(Number(dimensions) - (!widthSizeChecker(1440) ? 330 : 350)) }px` }}>
          <div className="d-flex justify-content-between align-items-center mx-3 my-3">
            <TextCom color={'#D4AF37'} className={'mb-3'} size={'20'}>Friends</TextCom>
            <div className="cursor-pointer d-flex justify-content-center align-items-center mb-3" onClick={()=>setFriendListModal(true)}>
              <TextCom color={'#D4AF37'} size={'20'}>See all</TextCom>
              <BiRightArrowAlt fill="#D4AF37" size={25} />
            </div>
          </div>
          <div className="friend-list">
          {
              friendList.length > 0 && friendList.map((item,idx)=>{
                if(idx<3){
                  return( FriendInfo({ img: item.image_1920, name: item.name, item }))}
})
            }
          </div>
          <div className="break"></div>
          <div className="d-flex justify-content-between align-items-center mx-3 my-3">
            <TextCom color={'#D4AF37'} className={'mb-3'} size={'20'}>Messages</TextCom>
            <Link to={`/chat-list`} className="d-flex justify-content-center align-items-center mb-3">
              <TextCom color={'#D4AF37'} size={'20'}>See all</TextCom>
              <BiRightArrowAlt fill="#D4AF37" size={25} />
            </Link>
          </div>
          <div className="group">
            {
              groupList.map((item,idx)=>(
            <Link to={`/message/${item.id}`}  className="groupItem mx-3 mb-3" key={idx}>
              <div className="group-circle">
                <HiMiniUserGroup size={30} fill="black" />
              </div>
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <TextCom color={'#D4AF37'} size={'18'}>{item.name}</TextCom>
                {/* <TextCom color={'#D4AF37'}>Hi all</TextCom> */}
              </div>
            </Link>
              ))
            }
          </div>
        </section>
      </div>
      <PureModal
        replace={true}
        isOpen={friendListsModal}
        scrollable={true}
        onClose={() => {
          setFriendListModal(false);
          return true;
        }}
      >

        <div className="modalForm">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Friend List</TextCom>
            <br />
            {
              friendList.length > 0 && friendList.map((item,idx)=>(
                <div className='d-flex justify-content-start align-items-start gap-3 mb-3'>
                <img src={item.cover_photo} width={50} height='auto' style={{borderRadius:'50%'}} key={idx} alt="" />
                <TextCom>{item.name}</TextCom>
                <br />
                </div>
              ))
            }
          </div>
        </div>
      </PureModal>
    </StyledRightSideChatActivity>
  )
}
export { RightSideChatActivity }