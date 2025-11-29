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
import {  getCheckFriendList, GetUser, userBlockUnblock } from "../store";
import { archiveChat, deleteConvo } from "../store/chat/chatSlice";
import { useDispatch, useSelector } from "react-redux";
import { callAllChannel } from "../store/chat/chatSlice";
import { Link, useNavigate } from "react-router-dom";
import { BsThreeDotsVertical } from "react-icons/bs";
import Swal from "sweetalert2";
import WebSocketManager from "./SocketController";
import DefaultProfile from '../../assets/default-profile.png'
import { useTheme } from "styled-components";

const RightSideChatActivity = ({changeCategory = null}) => {
  const dispatch = useDispatch()
  const { user, pwd } = useSelector((state) => state.auth.userLogin_data)
  const userData = useSelector((state) => state.auth.user_data);
  const [dimensions, setDimensions] = useState(0);
  const [activeTab,setActiveTab] = useState(null)
  const [friendList,setFriendList] = useState([])
  const [friendListsModal,setFriendListModal] = useState(false)
  const [groupList,setGroupList] = useState([])
  const navigate = useNavigate()
  const webSocketManager = WebSocketManager();
  const theme = useTheme();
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
    // console.log("friend list",res)
    setFriendList(res.payload.data.results)
  }
  const allChatList = async ()=>{
    
    const res = await dispatch(callAllChannel())
    const obj = [...res.payload.channels]
    
    // console.log("chat icon",
    //   obj
    // )
    setGroupList(obj.reverse())
  }

  const handleArchiveChat = async (item,e) => {
    e.stopPropagation()
    const obj = {
      "channel_id": item.channel.id,
      "partner_id": userData.partner_id
    }
    
    try {
      const res = await dispatch(archiveChat(obj))
      
      if(res.payload.isFullFilled){
        const Toast = Swal.mixin({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
          }
        });
        Toast.fire({
          icon: "success",
          title: "Successfully archived chat!!"
        });
        allChatList()
      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleBlock = async (action,item) => {
            
            if(item.partner.id){
        
              const obj = {
                "action": action,
                "block_partner_id": item.partner.id
              }
              const res = await dispatch(userBlockUnblock(obj))
              
              
              if(res.payload.isFullFilled){
                const Toast = Swal.mixin({
                  toast: true,
                  position: "top-end",
                  showConfirmButton: false,
                  timer: 3000,
                  timerProgressBar: true,
                  didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                  }
                });
                Toast.fire({
                  icon: "success",
                  title: `Successfully ${action === "create" ? "blocked" : "unblocked"}!!`
                });
                allChatList('reset')
              }
            }
          }

  const handleDeleteConvo = async (item) => {
    const obj = {
      "channel_id": Number(item.channel.id),
      "partner_id": Number(userData.partner_id)
    }
    
    try {
      const res = await dispatch(deleteConvo(obj))
      
      if(res.payload.isFullFilled){
        const Toast = Swal.mixin({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
          }
        });
        Toast.fire({
          icon: "success",
          title: "Successfully deleted conversation!!"
        });
        allChatList()
      }
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(()=>{
    friendListFunc()
    allChatList()
    dispatch(GetUser(userData?.id))

    webSocketManager.connect(user, pwd)
    webSocketManager.addMessageHandler(async (data) => {
        const incomingData =await JSON.parse(data)
        // const incomingData =incomingDataRes.reverse()
        
        
        if(incomingData[0].message.type === 'mail.channel/total_serverMessageUnreadCounter'){
            // setMessage( message.filter((item)=>item.id!== incomingData[0].message.payload.message_id[0]))
            
            dispatch(GetUser(userData?.id))
        } 
        
        // CallApi()
    })
  },[])
  const FriendInfo = ({ img, name, online,item }) => {
    // console.log('item',item)
   
    return (
      <Link to={`/profile/${item.id}/${item.partner_id}`} className="cursor-pointer d-flex justify-content-between align-items-center mx-3 mb-3">
        <div className="d-flex justify-content-start align-items-center gap-3">
          <img src={img}  width={50} height={50}  style={{borderRadius:'50%', objectFit:'cover'}} alt="" />
          <TextCom color={theme.textColor}>{name}</TextCom>
        </div>
        <div className={`${online === "offline" ? 'red' : 'green'}`}></div>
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
            <TextCom color={theme.textColor} align={'left'} className={'mb-3'}>Blogs</TextCom>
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
            <TextCom color={theme.textColor} className={'mb-3'} size={'20'}>Friends</TextCom>
            <div className="cursor-pointer d-flex justify-content-center align-items-center mb-3" onClick={()=>setFriendListModal(true)}>
              
              <TextCom color={theme.textColor} size={'20'}>See all</TextCom>
              <BiRightArrowAlt fill={theme.textColor} size={25} />
            </div>
          </div>
          <div className="friend-list">
          {
              friendList.length > 0 && friendList.map((item,idx)=>{
                
                if(idx<3){
                  return( FriendInfo({ img: item.image_1920, name: item.name, online: item.im_status, item }))}
})
            }
          </div>
          <div className="break"></div>
          <div className="d-flex justify-content-between align-items-center mx-3 mt-4 mb-3 position-relative">
            <TextCom color={theme.textColor} className={'mb-3'} size={'20'}>Messages</TextCom>
            <Link to="/chat-list" state={{ refresh: true, from: "home" }}
            className="d-flex justify-content-center align-items-center mb-3">
              <TextCom color={theme.textColor} size={'20'}>See all</TextCom>
              <BiRightArrowAlt fill={theme.textColor} size={25} />
            </Link>
            <div className="unread-count bg-danger ">
                {userData.total_unread_count}
              </div>
          </div>
          <div className="group">
            {
              groupList && groupList.length > 0 && groupList.slice(0, 4).map((item,idx)=>{
                // console.log("chat icon",
                
                  const chatMembers = item.channel.channelMembers[0][1].filter((person, index) => {
                    if(person.persona.partner.user.id !== userData.id){
                      return person
                    }
                  })

               
                // )
            if(item.name !== "general"){

            
              return <div className="groupItem mx-3 mb-3">
              <Link to={`/message/${item.id}`} className="groupItem" key={idx}>
                <div className="group-circle">
                  {
                    item.channel?.channel_type === "channel" ? 
                    <HiMiniUserGroup size={30} fill="black" />
                    :
                    
                    <img src={chatMembers.length > 0 && chatMembers[0].persona.partner.image_1920 !== "" ? chatMembers[0].persona.partner.image_1920 : DefaultProfile} style={{width : "50px", height: "50px", borderRadius : "50%"}}/>
                  }
                  
                </div>
                <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                  <TextCom color={theme.textColor} size={'18'}>
                  {item.channel?.channel_type === "channel" ? item.name : chatMembers.length > 0 ? item.block_from.includes(Number(chatMembers.length > 0 ? chatMembers[0].persona.partner.id : 0)) ? "user@yc" : chatMembers.map((member) => {return member.persona.partner.name}) : ""
                }
                    </TextCom>
              
                </div>
                {
                  item.channel.serverMessageUnreadCounter && Number(item.channel.serverMessageUnreadCounter) > 0 ? <p className="unseen-msg-counter">{item.channel.serverMessageUnreadCounter}</p> : <></>
                }
              </Link>
                <div className='position-relative hover-func'>
                  <BsThreeDotsVertical fill={theme.textColor} size={25} />
              
                  
                  <div className="comment-func-block">
                    <TextCom size={16} className={'fw-bold'} onClick={(e) => handleArchiveChat(item,e)}>Archive</TextCom>
                    
                    {item.channel?.channel_type !== "channel" ? !item.block_to.includes(Number(chatMembers.length > 0 ? chatMembers[0].persona.partner.id : 0)) ? <TextCom color='#e83333' size={16} className={'fw-bold font-red'} onClick={(e) => {
                      if(chatMembers.length > 0 && chatMembers[0].persona) {
                        handleBlock("create",chatMembers[0].persona)
                      }
                      }}>Block</TextCom> : 
                      <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={(e) => {
                        if(chatMembers.length > 0 && chatMembers[0].persona) {
                          handleBlock("unblock",chatMembers[0].persona)
                        }
                        }}>Unblock</TextCom>
                      : 
                      ""
                    }
                    <TextCom size={16} className={'fw-bold font-red'} onClick={(e) => handleDeleteConvo(item,e)}>Delete</TextCom>
                  </div>
                  
                </div>
              </div>
            }
          })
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

        <div className="modalForm ">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Friend List</TextCom>
            <br />
            {
              friendList.length > 0 && friendList.map((item,idx)=>(
                <div className='d-flex justify-content-start align-items-center gap-3 mb-3' onClick={()=>{
                  navigate(`/profile/${item.id}/${item.partner_id}`)}}>
                <img src={item.image_1920} width={50} height={50}  style={{borderRadius:'50%', objectFit:'cover'}} key={idx} alt="" />
                <TextCom>{item.name}</TextCom>
                <div className={`${item.im_status === "offline" ? 'red' : 'green'}`}></div>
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