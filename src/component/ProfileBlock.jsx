import { Fragment, memo, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import InputFiles from 'react-input-files';
import { useDispatch, useSelector } from 'react-redux';
import { GiCutDiamond, GiWeightLiftingUp } from 'react-icons/gi'
import { IoArrowRedoOutline } from "react-icons/io5";
import { CgGym } from "react-icons/cg";
import { BiWorld } from "react-icons/bi";
import PureModal from 'react-pure-modal';
import { HiPencil } from "react-icons/hi";
import { IoCartOutline } from "react-icons/io5";
import { TiTick } from "react-icons/ti";
import { CiSquarePlus } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { BsThreeDotsVertical } from "react-icons/bs";
import ProfileBg from '../../assets/profilebg.svg'
import ProfileImg from '../../assets/profileimg.svg'
import { AiFillGold } from "react-icons/ai";
import { TextCom } from './TextCom';
import { ButtonCom } from './ButtonCom';
import { StyledProfileBlock } from '../theme';
import { GetUser, PostUser, acceptFriendStatus, cancelFriendStatus, checkFriendStatus, createFollow, createFriendReq, deleteFollow, forgotPassword, getBlockList, getCheckFriendList, otpValidate, rejectFriendStatus, unfriend, userBlockUnblock } from '../store';
import { copyToClipboard } from '../utils';
import { callGroupChatID } from '../store/chat/chatSlice';
import DefaultCoverPhoto from '../../assets/default-cover-photo.jpg'
import WebSocketManager from './SocketController';
import { useTheme } from 'styled-components';


const ProfileBlock = ({otherProfile = false,getFriendList,fetchFollowers}) => {
  const {userID:otherUserID, partnerID:otherPartnerID} = useParams()
  const userData = useSelector((state) => state.auth.user_data);
  const theme = useTheme()
  const otherUserData = useSelector((state) => state.auth.otherUser_data);
  const [coverImg, setCoverImg] = useState(userData?.cover_photo);
  const [backgroundImg, setBackgroundImg] = useState(userData?.image_1920)
  const [friendStatus,setFriendStatus] = useState('')
  const [friendRequestStatus, setFriendRequestStatus] = useState('')
  const [friendRelation,setFriendRelation] = useState()
  const [totalFriendList,setFriendList]= useState([])
  const [blockList,setBlockList] = useState([])
  const [isBlockedUser,setIsBlockedUser] = useState(false)
  const [friendListsModal,setFriendListModal] = useState(false)
  const [groupMessageId,setGroupMessageId] = useState(0)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [data, setData] = useState({
    name: null,
    bio: null,
    cover_photo: null,
    image_1920: null
  })
  const [followStatus, setFollowStatus] = useState(false)
  const [loading, setLoading] = useState(false)
  // const webSocket = WebSocketManager();
  const CallApi = async()=>{
    setLoading(true)
    const res = await dispatch(checkFriendStatus(otherUserID))
    
    
    if(res.payload.isFullFilled){
      setFriendStatus(res.payload.data.friend_status)
      setFriendRequestStatus(res.payload.data.friend_req_status)
      setFriendRelation(res.payload.data.friend_request_id)
      setFollowStatus(res.payload.data.is_follow)
    }
    
    setLoading(false)
    
  }
  const friendList = async ()=>{
    const res = await dispatch(getCheckFriendList(otherProfile ? otherUserID   : userData.id))
    console.log(res,'res')
    setFriendList(res.payload.data.results)
    if(getFriendList){ getFriendList(res.payload.data.results)
    console.log('this do')
    }
  }
  const CallblockList = async () =>{
    const obj = {
      "filters": `[('from_partner_id','=',${userData.partner_id})]`,
      // "offset": 0,
      // "limit": 10,
      "order": "create_date desc"
    }
    const res = await dispatch(getBlockList(obj))
    setBlockList(res.payload.data.results)
    const blockUser = res.payload.data.results.filter((item)=> item.to_partner_id.id === Number(otherPartnerID))
    setIsBlockedUser(blockUser.length > 0 ? blockUser[0] : false)
  }

  const blockControl = async () =>{
    const obj = {
      "action": isBlockedUser === false ? "create" : "unblock",
      "block_partner_id": otherPartnerID
    }
    const res = await dispatch(userBlockUnblock(obj))
    CallblockList()
  }

  const getChatID = async ()=>{
    if(otherProfile === true){
      const obj = {
        model: "mail.channel",
          method: "channel_get",
          args: {},
          path:"res.partner/im_search",
          kwargs:{
              partners_to:[Number(otherPartnerID)]
          }
      }
      const res = await dispatch(callGroupChatID(obj))
      if(res?.payload?.id) setGroupMessageId(res.payload.id)
      console.log('getChatID',res.payload.id,otherPartnerID)
    }
  }
  useEffect(() => {
    dispatch(GetUser(userData?.id))
    CallApi()
    friendList()
    CallblockList()
    getChatID()
    console.log("other user data" , otherUserData)
  }, [otherUserID, otherPartnerID])
  const ShowPopup = async () => {
    const res = await dispatch(forgotPassword({ phone: userData?.phone }));

    Swal.fire({
      title: "We send OTP to your phone number",
      text: "Are you sure? you won't be able to revert this! ",
      icon: "warning",
      input: 'text',
      inputAutoFocus: true,
      inputAttributes: {
        autocapitalize: "off"
      },
      showLoaderOnConfirm: true,
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      preConfirm: async (otp) => {
        try {
          const obj = { otp, to_remove_user: true }
          const res = await dispatch(otpValidate(obj))
          if (res.payload.isFullFilled === true) return navigate('/login', { state: 'Account Deleted Successfully' })
          // return response.json();
        } catch (error) {
          Swal.showValidationMessage(`
            Request failed: ${error}
          `);
        }
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: `Successfully Deleted`,
        });
      }
    })
  }
  const CheckRole = _ => {
    const role =otherProfile ? otherUserData?.member_plan_id?.member_type : userData?.member_plan_id?.member_type;
    if (!role) return <></>;
    if (role === 'Gold') {
      return <AiFillGold fill="#ffd500 " />
    } else if (role === 'Diamond') {
      return <GiCutDiamond fill="#ffd500 " />
    }
  }
  const layerAdd = (from) => {
    const layerAdd = document.querySelector('.layerAdd')
    if (from === 'none') {
      layerAdd.classList.remove('hoverEff')
    } else {
      layerAdd.classList.toggle('hoverEff')

    }
  }

  const EditProfileName = (from) => {
    const InputFucBlock = document.querySelector('.input-name-func-block')
    const InputBioFucBlock = document.querySelector('.input-bio-func-block')
    switch (from) {
      case 'nameChange':
        InputFucBlock.classList.toggle('d-none')
        layerAdd('nameChange')
        break;
      case 'bioChange':
        InputBioFucBlock.classList.toggle('d-none')
        layerAdd('bioChange')
        break;
      case null:
        InputFucBlock.classList.add('d-none')
        InputBioFucBlock.classList.add('d-none')
        layerAdd('none')
        break;
      default:
        break;
    }
  }
  const UploadFunc = async (toload, cb) => {
    await new Promise((resolve, reject) => {
      let fileReader = new FileReader()
      fileReader.readAsDataURL(toload);
      fileReader.onload = async function (fileLoadedEvent) {
        let base64File = fileLoadedEvent.target.result
        await cb({ 0: base64File })
        resolve();
        
      }
    })
  }

  const ChangeBase64 = async (files, from) => {
    for (let i = 0; files.length > i; i++) {
      const fileToLoad = files[i];
      await UploadFunc(fileToLoad, async (res) => {
        // setuploadFile({ ...uploadFile, ...res })
        if (from === 'cover_photo') {
          setData({ ...data, cover_photo: res[0] })
          sendReq(from, res[0])
        } else {
          sendReq(from, res[0])
          setData({ ...data, image_1920: res[0] })
        }
      })
    }
  }
  async function sendReq(from, img) {
    let obj = {
      userId: userData?.id
    }
    console.log(from, 'from')
    console.log('data', data)
    if (from === 'name') {
      obj.name = data.name
    } else if (from === 'bio') {
      obj.bio = data.bio
    } else if (from === 'cover_photo') {
      setCoverImg('')
      obj.cover_photo = img?.split(',')[1]
    } else {
      setBackgroundImg("")
      obj.image_1920 = img?.split(',')[1]
    }
    const result = await dispatch(PostUser(obj));
    console.log('rsssss', result);
    if(result.payload && result.payload.isFullFilled && result.payload.data){
      setCoverImg(result.payload.data.cover_photo)
      setBackgroundImg(result.payload.data.image_1920)
    }else{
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
        icon: "error",
        title: result.payload.message
      });
    }
    

    dispatch(GetUser(userData?.id))
    EditProfileName(null)
  }

  const reqCreateFriend = async ()=>{
    const obj = {
      "to_user_id": Number(otherUserID)
    }
    const res = await dispatch(createFriendReq(obj))
    CallApi()
  }
  const cancelFriReq = async ()=>{
    const res = await dispatch(cancelFriendStatus(friendRelation))
    console.log("cancel fri", res)
    CallApi()
  }
  const acceptFri = async ()=>{
    const res = await dispatch(acceptFriendStatus(friendRelation))
    console.log("cancel fri", res)
    CallApi()
  }
  const rejectFri = async () => {
    const res = await dispatch(rejectFriendStatus(friendRelation))
    console.log("cancel fri", res)
    CallApi()
  }
  const unfriendFun = async ()=>{
    const res = await dispatch(unfriend(friendRelation))
    console.log("cancel fri", res)
    CallApi()
  }
  const popupFreindList = ()=>{
    setFriendListModal(true)
    friendList()
  }

  const handleFollow = async () => {
    const obj = {
      "to_user_id": otherUserData.id,
      "to_partner": otherUserData.partner_id
    }
    // console.log(otherUserData.partner_id, otherUserData.id)
    const res = await dispatch(createFollow(obj))
    console.log("follow res", res)
    
    CallApi()
    fetchFollowers()
  }

  const handleUnfollow = async () => {
      // const obj = {}
      // console.log("follower_id",otherUserData.follower_id)
      
      try {
        const userRes = await dispatch(GetUser(otherUserData?.id))
        
        if(userRes.meta.requestStatus === "fulfilled"){
          const res = await dispatch(deleteFollow(Number(userRes.payload.follower_id)))
          console.log("unfollow",res)
          CallApi()
          fetchFollowers()
        }
       
      } catch (error) {
        console.log(error)
      }
    }
  return (
    <StyledProfileBlock>
      
      <div className="banner">
        <img src={otherProfile ? otherUserData?.cover_photo ? otherUserData?.cover_photo : DefaultCoverPhoto : coverImg ? coverImg : DefaultCoverPhoto} alt="" className='w-100' />
        {
          !otherProfile &&
        <div className='overlay-bgimg'>
          <InputFiles accept='.jpg,.jpeg,.png' style={{ width: '100%', height: '100%' }} onChange={files => [ChangeBase64(files, 'cover_photo')]}>
            <div className="content d-flex justify-content-center align-items-center h-100">
              <CiSquarePlus size={25} />
            </div>
          </InputFiles>
        </div>
        }
      </div>
      <div className="profile-info">
        <div className="d-flex justify-content-start align-items-center gap-4 mb-3">
          <div className="profile-img cursor-pointer">
            <img src={otherProfile ? otherUserData?.image_1920 :backgroundImg} alt="" width={100} height={100} />
            {
              !otherProfile &&
            <div className="overlay-profileimg">
              <InputFiles tabindex='1' accept='.jpg,.jpeg,.png' style={{ width: '100%', height: '100%' }} onChange={files => [ChangeBase64(files, 'image_1920')]}>
                <div className="content d-flex justify-content-center align-items-center h-100">
                  <CiSquarePlus size={25} />
                </div>
              </InputFiles>
            </div>
            }
          </div>
          <div className='layerAdd' onClick={() => EditProfileName(null)} />
          <div>
            <div className='position-relative'>
              <div className="position-absolute">
                <div className="input-name-func-block d-none" style={{ zIndex: 5 }}>
                  <div className="input-style w-100">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete='off'
                      className='w-100'
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                    />
                  </div>
                  <div className="profile-name-function-block">
                    <div className="d-flex justify-content-center align-items-center gap-2">
                      <div className="tick-border" onClick={() => sendReq('name')}>
                        <TiTick size={26} fill={theme.textColor} />
                      </div>
                      <div className="cross-border" onClick={() => EditProfileName('nameChange')}>
                        <RxCross2 size={24} color={theme.textColor} />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="input-bio-func-block d-none" style={{ zIndex: 5, marginTop: '10px' }}>
                  <div className="input-style w-100">
                    <input
                      type="text"
                      id="bio"
                      name="bio"
                      autoComplete='off'
                      className='w-100'
                      onChange={(e) => setData({ ...data, bio: e.target.value })}
                    />
                  </div>
                  <div className="profile-name-function-block">
                    <div className="d-flex justify-content-center align-items-center gap-2">
                      <div className="tick-border" onClick={() => sendReq('bio')}>
                        <TiTick size={26} fill={theme.textColor} />
                      </div>
                      <div className="cross-border" onClick={() => EditProfileName('bioChange')}>
                        <RxCross2 size={24} color={theme.textColor} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-start profile-name align-items-center gap-1">
                <TextCom color={theme.textColor} size={20} className={'fw-bold'}>{otherProfile ? otherUserData?.name :userData?.name}</TextCom>
                {CheckRole()}
                {
                  !otherProfile &&
                <HiPencil fill={theme.textColor} className='cursor-pointer' onClick={() => EditProfileName('nameChange')} />
                }
                {
                  // otherProfile ?
                  <div className={`${otherUserData?.im_status === "offline" ? 'red' : 'green'}`}></div>
                  // :
                  // null
                }
                
              </div>
            </div>


            <div className="d-flex justify-content-start align-items-center gap-1 mb-3">
              <TextCom color={theme.textColor} size='16'>{otherProfile ? otherUserData?.bio :userData?.bio || 'No bio yet'}</TextCom>
              {
                !otherProfile &&
              <HiPencil fill={theme.textColor} className='cursor-pointer' onClick={() => EditProfileName('bioChange')} />
              }
            </div>
            {
              otherProfile &&
              <>
              {friendRequestStatus==='requesting' &&
              <ButtonCom className='px-3' onClick={()=>cancelFriReq()}>Cancel Request</ButtonCom>
              // :
              // <ButtonCom className='px-3' onClick={()=>reqCreateFriend()}>Add Friend</ButtonCom>
            }
            {
              friendRequestStatus==='done' && friendStatus === "friend" &&
              <ButtonCom className='px-3' onClick={()=>unfriendFun()}>UnFriend</ButtonCom>

            }
            {
              friendStatus==='none' && (!friendRequestStatus || friendRequestStatus === "reject") &&
              <ButtonCom className='px-3' onClick={()=>reqCreateFriend()}>Add Friend</ButtonCom>
            }
            {
              friendRequestStatus==='draft' && 
              <>
              <ButtonCom className='px-3' onClick={()=>acceptFri()}>Accept</ButtonCom>
              <ButtonCom className='px-3 ms-3' onClick={()=>rejectFri()}>Reject</ButtonCom>
              </>

            }

              {/* <ButtonCom className='px-3 mx-3' onClick={()=>blockControl()}>{isBlockedUser === false? 'Block' :'Unblock'}</ButtonCom> */}
              {otherProfile && groupMessageId !== 0 && <ButtonCom className='px-3 mx-3' onClick={()=>navigate(`/message/${groupMessageId}`)}>Message</ButtonCom>}
              {
                !loading ?
                followStatus ? <ButtonCom className='px-3' onClick={() => handleUnfollow()}>Unfollow</ButtonCom> : <ButtonCom className='px-3' onClick={() => handleFollow()}>Follow</ButtonCom> : <></>
              }
              
              </>
            }

            {
              !otherProfile &&
            <div className="d-flex justify-content-start align-items-center gap-1">
              {/* <ButtonCom className='px-3'>Edit Profile</ButtonCom> */}
              <ButtonCom icon={<IoArrowRedoOutline size={23} />} onClick={()=> copyToClipboard(`${window.location.href}/${userData.id}/${userData.partner_id}`)}/>
              <div className='parent-setting'>
                <BsThreeDotsVertical fill={theme.textColor} size={25} />
                <div className='setting cursor-pointer'>
                  <TextCom size='16' className={'mx-4 my-1'} onClick={() => ShowPopup()}>Delete</TextCom>
                </div>
              </div>
            </div>
            }
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center changeDirection">
          <div className='d-flex justify-content-left align-items-center gap-5'>
            <div className="d-flex justify-content-left align-items-center flex-column" onClick={()=> popupFreindList()}>
              <TextCom color={theme.textColor} size={23}>{otherProfile ? otherUserData?.total_friend :userData?.total_friend}</TextCom>
              <TextCom color={theme.textColor} size={16}>Friend</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={theme.textColor} size={23}>{otherProfile ? otherUserData?.total_social_post :userData?.total_social_post}</TextCom>
              <TextCom color={theme.textColor} size={16}>Posts</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={theme.textColor} size={23}>{otherProfile ? otherUserData?.total_shop_post :userData?.total_shop_post}</TextCom>
              <TextCom color={theme.textColor} size={16}>Shop Posts</TextCom>
            </div>
          </div>
          <div className='d-flex justify-content-center align-items-center gap-3'>
            <Link to={otherProfile ? `/profile/${otherUserID}/${otherPartnerID}/fitness` :'/profile/fitness'}>
              <ButtonCom icon={<CgGym size={25} />} className='p-1'>Fitness</ButtonCom>
            </Link>
            <Link to={otherProfile ? `/profile/${otherUserID}/${otherPartnerID}` :'/profile'}>
              <ButtonCom icon={<BiWorld size={25} />} className='p-1'>Social</ButtonCom>
            </Link>
            <Link to={otherProfile ? `/profile/${otherUserID}/${otherPartnerID}/shop` :'/profile/shop'}>
              <ButtonCom icon={<IoCartOutline size={25} />} className='p-1'>&nbsp;&nbsp;Shop&nbsp;&nbsp;</ButtonCom>
            </Link>
          </div>
        </div>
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

        <div className="modalForm yellow-modalform">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Friend List</TextCom>
            <br />
            {
              totalFriendList.length > 0 && totalFriendList.map((item,idx)=>(
                <div onClick={()=> navigate(`/profile/${otherUserID}/${otherPartnerID}`)} className='d-flex justify-content-start align-items-center gap-3 mb-3'>
                <img src={item.image_1920} width={50} height={50} style={{borderRadius:'50%', objectFit:'cover'}} key={idx} alt="" />
                <TextCom>{item.name}</TextCom>
                <div className={`${item.im_status === "offline" ? 'red' : 'green'}`}></div>
                <br />
                </div>
              ))
            }
          </div>
        </div>
      </PureModal>
    </StyledProfileBlock>
  )
}
export { ProfileBlock }