import { useCallback, useEffect, useState } from 'react';
import { BsFillPeopleFill, BsThreeDotsVertical } from "react-icons/bs";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaThumbsUp, FaUsersRays, FaUsersRectangle } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { FaBoxArchive } from "react-icons/fa6";
import { IoMdPhotos } from "react-icons/io";
import { StyledProfileHome } from '../../theme'
import SquareAungAung from '../../../assets/sqaungaung.svg'
import PureModal from 'react-pure-modal';
import {  RiSortAsc } from "react-icons/ri";

import { TextCom, ButtonCom, Post, ProfileBlock } from '../../component'
import { useDispatch, useSelector } from 'react-redux';
import { deleteFollow, followerList, followingList, getBlockList, getCheckFriendList, getMainPost, getPartnerImage, getSavedPostsList, sendFeedBack, unSavePost, userBlockUnblock } from '../../store';
import { Link, NavLink, useNavigate, useParams } from 'react-router-dom';
import Swal from 'sweetalert2';
import { FaSearch } from 'react-icons/fa';
import { useTheme } from 'styled-components';

const MainProfile = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {userID:otherUserID, partnerID:otherPartnerID} = useParams()
  const userData = useSelector((state) => state.auth.user_data);
  const [postData, setPostData] = useState([])
  const [makeFunc, setMakeFunc] = useState(false)
  const [friendList,setFriendList] = useState([])
  const [friendListsModal,setFriendListModal] = useState(false)
  const [blockListModal,setBlockListModal] = useState(false)
  const [photosModal,setPhotosModal] = useState(false)
  const [feedbackModal,setFeedbackModal] = useState(false)
  const [blockList,setBlockList] = useState([])
  const [feedbackText,setFeedBackText] = useState('')
  const [imageList,setImageList]=useState([])

  const [loading, setLoading] = useState(true)

  const [showSavedPosts, setShowSavedPosts] = useState(false)
  const [currentTab, setCurrentTab] = useState("posts")
  const [savedPosts, setSavedPosts] = useState([])
  const [followers , setFollowers] = useState([])
  const [following , setFollowing] = useState([])
  const [followingSearch, setFollowingSearch] = useState("")
  const [followersSearch, setFollowersSearch] = useState("")
  const theme = useTheme()
  const apiCalling = async () => {
    const obj = {
      filters: `[('partner_id','=',${userData?.partner_id})]`,
      // "offset": 3,
      // "limit": 10,
      order: "create_date desc"
    }
    const result = await dispatch(getMainPost(obj))
    console.log("own posts", result)
    setPostData(result.payload.data.results)
  }
  const FriendListApiCalling = async () => {
    const res =await dispatch(getCheckFriendList(userData.id))
  }
  console.log('friendList',friendList)
  useEffect(() => {
    apiCalling()
  }, [makeFunc])
  useEffect(() => {
    const fetchAllData = async () => {
    setLoading(true)
    try {
      await Promise.all([
        apiCalling(),
        FriendListApiCalling(),
        fetchFollowers(),
        fetchFollowing(),
      ])
    } catch (error) {
      console.error("Error fetching data:", error)
    } finally {
      setLoading(false)
    }
  }

  fetchAllData()
  }, [])
  const sendFeedback =async ()=>{
    const obj ={
      name: feedbackText,
      to_partner_id: 1474
    }
    const res = await dispatch(sendFeedBack(obj))
    setFeedbackModal(false)
    setFeedBackText('')
  }
  const ShowBlockList = async ()=>{
    setBlockListModal(true)
    const obj = {
      "filters": `[('from_partner_id','=',${userData.partner_id})]`,
      // "offset": 0,
      // "limit": 10,
      "order": "create_date desc"
    }
    
    const res = await dispatch(getBlockList(obj))
    console.log('res',res)
    setBlockList(res.payload.data.results)
  }

  const ShowSavedPosts = async () => {
    setCurrentTab("savedPosts")
    const obj = {
      filters: `[('create_uid','=',${userData?.id})]`,
       
      order: "create_date desc"
    }
    const res = await dispatch(getSavedPostsList(obj))
    if(res.payload.isFullFilled){
      setSavedPosts(res.payload.data.results)
    }
    console.log("saved posts" , res)
  }

  const showFollowers = async () => {
    setCurrentTab("followers")
  }
  const showFollowing = async () => {
    setCurrentTab("following")
  }

  const CheckPhotos = async ()=>{
    const obj = {
      filters: `[('id','=',${userData.partner_id})]`,
      // id is partner id.
      offset: 0,
      limit: 2,
      order: "create_date desc"
    }
    const res = await dispatch(getPartnerImage(obj))
    if(res.payload.data.result.length > 0){
      setPhotosModal(true)
    }
    setImageList(res.payload.data.result)
  }
  const blockControl = async (id) =>{
    const obj = {
      "action": "unblock",
      "block_partner_id": id
    }
    const res = await dispatch(userBlockUnblock(obj))
    setBlockListModal(false)

  }

  const unSavePostFun = async (id) => {
    // console.log(id)
    const res = await dispatch(unSavePost(id))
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
        title: "Successfully unsaved post!!"
      });
      ShowSavedPosts()
    }
  }

  const fetchFollowers = async () => {
    const obj = {
      "offset":0,
      "limit":10,
      "user_id" : userData.id,
      "search_name":followersSearch
    }
    console.log("followersSearch",followersSearch)
    const res = await dispatch(followerList(obj))
    console.log("followers",res)
    if(res.payload.isFullFilled){
      setFollowers(res.payload.data)
    }
  }

  const fetchFollowing = async () => {
    const obj = {
      "offset":0,
      "limit":10,
      "user_id" : userData.id,
      "search_name":followingSearch
    }
    const res = await dispatch(followingList(obj))
    console.log("following",res)
    if(res.payload.isFullFilled){
      setFollowing(res.payload.data)
    }
  }

  const handleUnfollow = async (id) => {
    // const obj = {}
    try {
      const res = await dispatch(deleteFollow(id))
      console.log("unfollow",res)
      fetchFollowing()
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <StyledProfileHome>
      {
        loading ? <TextCom>Loading...</TextCom> :
        <>
            <ProfileBlock getFriendList={setFriendList}/>
      <div className="news-feed">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3">
            <BsFillPeopleFill fill={theme.textColor} size={25} />
            <TextCom color={theme.textColor} size={'20'}>Friends</TextCom>
          </div>
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3 cursor-pointer" onClick={()=>setFriendListModal(true)}>
            <TextCom color={theme.textColor} size={'20'}>See all</TextCom>
            <BiRightArrowAlt fill={theme.textColor} size={25} />
          </div>
        </div>
        <div className="friends mb-3">
          {
            friendList.length > 0 && friendList.map((item,idx)=>(
          <div className="friend cursor-pointer" key={idx} onClick={()=>navigate(`/profile/${item.id}/${item.partner_id}`)}>
            <img src={item.image_1920} width={80} height={80} alt="" style={{objectFit : 'cover'}}/>
            <TextCom color={theme.textColor}>{item.name}</TextCom>
          </div>
            ))
          }
          
        </div>
        <div className="function d-flex justify-content-start align-items-center gap-2 mb-3">
          {/* <Link to='/profile'> */}
          <ButtonCom icon={<IoMdPhotos size={25} />} className='py-1' onClick={()=>CheckPhotos()}>&nbsp;Photos&nbsp;</ButtonCom>
          {/* </Link> */}
          <ButtonCom icon={<MdBlock size={25} />} className='py-1' onClick={()=>ShowBlockList()}>Blocked&nbsp;</ButtonCom>
          <ButtonCom icon={<FaBoxArchive size={22} />} className='py-1' onClick={()=>ShowSavedPosts()}>Saved Posts&nbsp;</ButtonCom>
          <ButtonCom icon={<FaUsersRays size={22} />} className='py-1' onClick={()=>showFollowers()}>Followers</ButtonCom>
          <ButtonCom icon={<FaUsersRectangle size={22} />} className='py-1' onClick={()=>showFollowing()}>Following</ButtonCom>
          {/* <ButtonCom icon={<FaThumbsUp size={25} />} className='py-1' onClick={()=> setFeedbackModal(true)}>FeedBack</ButtonCom> */}
        </div>

        {/* {
          imageList && imageList.map((item,idx)=>(
            <>
            <img src={item.image_1920} width={50} height={50} alt={item.name} key={idx} />
            </>
          ))
        } */}
        <div className="post-and-activites">
          {
            currentTab === "savedPosts" &&
            <TextCom color={theme.textColor} className={'mb-3'}>Saved Posts</TextCom>
          }
          {
            currentTab === "posts" && <TextCom color={theme.textColor} className={'mb-3'}>Posts and activities</TextCom>
          }

          {
            currentTab === "followers" && <TextCom color={theme.textColor} className={'mb-3'}>Followers</TextCom>
          }
          {
            currentTab === "following" && <TextCom color={theme.textColor} className={'mb-3'}>Following</TextCom>
          }
          

          {
            currentTab === "savedPosts" && 
            savedPosts && savedPosts.length > 0 && savedPosts.map((item) => {
              console.log("saved post",item)
              return <div className="crQxoA p-3 d-flex justify-content-between align-items-center mb-3 saved-post">
                <div className='d-flex align-items-center gap-3'>
                  {
                    item.post_media_url && <img src={item.post_media_url ? item.post_media_url : ''} style={{width : "100px", height : '100px', objectFit : 'cover' , borderRadius : '4px'}}/>
                  }
                  
                  <div>
                    <TextCom color={theme.textColor} className={'mb-3'}>{item.social_post_id.caption ? item.social_post_id.caption : ''}</TextCom>
                    <TextCom color={theme.textColor} className={'mb-3'}>Posted by {item.create_user ? item.create_user : ''}</TextCom>
                  </div>
                </div>
                
                <div className='d-flex gap-3'>
                <Link to={`/post/post-detail/${item.social_post_id.id ? item.social_post_id.id : item.shop_post_id.id}`} color='#e83333' style={{cursor : 'pointer'}} size={16} className={'fw-bold'} >View Post</Link>
                <TextCom color='#e83333' style={{cursor : 'pointer'}} size={16} className={'fw-bold'} onClick={() => unSavePostFun(item.id)}>Unsave</TextCom>
                </div>
              </div>
              }) 
          }
           {
            currentTab === "posts" && postData && postData.map((item) => (
              <Post item={item} sharepost={item.share_post_id.id !== null ? true : false} loggedPartnerID={userData?.partner_id} sendCreated={setMakeFunc} />
            ))
            
           } 

           {
            currentTab === "followers" && 
            <div className=''>
              <div className='d-flex align-items-center gap-2'>
                <div className='relative search-box-container'>
                  <FaSearch className="icon"/>
                  <input type='text' value={followersSearch} onChange={(e) => setFollowersSearch(e.target.value)}></input>
                </div>
                <ButtonCom onClick={() => fetchFollowers()} style={{height:"40px"}}>Search</ButtonCom>
              </div>

              <div className='d-flex align-items-center justify-content-between mt-4'>
                <TextCom as='h4' size='30px' color={theme.textColor}>{followers && followers.length > 0 ? followers.length : 0} Followers</TextCom>
                
              </div>

              <div className='mt-4'>
                {
                  followers && followers.length > 0 ? 
                  followers.map((item,index) => {
                    return(
                      <div className='d-flex align-items-center justify-content-between my-4'>
                        <div className='d-flex gap-2 align-items-center'>
                          <img src={item.image_1920} width="50px" height="50px" className='rounded-circle' style={{objectFit:"cover"}}></img>
                          <TextCom as='h6' size='16px' color={theme.textColor}>{item.name}</TextCom>
                        </div>
                        
                      <ButtonCom><Link className='text-black' to={`/profile/${item.id}/${item.partner_id}`}>View</Link></ButtonCom>
                      </div>
                    )
                  })
                  :
                  <TextCom color={theme.textColor}>No Followers Found!</TextCom>
                }
                
              </div>
            </div>
           }
           {
            currentTab === "following" && 
            <div className=''>
            <div className='d-flex align-items-center gap-2'>
              <div className='relative search-box-container'>
                <FaSearch className="icon"/>
                <input type='text' value={followingSearch} onChange={(e) => setFollowingSearch(e.target.value)}></input>
              </div>
              <ButtonCom onClick={() => fetchFollowing()} style={{height:"40px"}}>Search</ButtonCom>
            </div>

            <div className='d-flex align-items-center justify-content-between mt-4'>
              <TextCom as='h4' size='30px' color={theme.textColor}>{following && following.length > 0 ? following.length : 0} Following</TextCom>
              <RiSortAsc color={theme.textColor}  size="20px"/>
            </div>

            <div className='mt-4'>
              {
                following && following.length > 0 ? 
                following.map((item,index) => {
                  return(
                    <div className='d-flex align-items-center justify-content-between my-4' style={{objectFit:"cover"}}>
                      <div className='d-flex gap-2 align-items-center'>
                        <img src={item.image_1920} width="50px" height="50px" className='rounded-circle'></img>
                        <TextCom as='h6' size='16px' color={theme.textColor}>{item.name}</TextCom>
                      </div>
                      
                    <div className='d-flex align-items-center gap-2'>
                    <ButtonCom><Link className='text-black' to={`/profile/${item.id}/${item.partner_id}`}>View</Link></ButtonCom>
                    <ButtonCom onClick={() => handleUnfollow(item.follower_id)}>Unfollow</ButtonCom>
                    </div>
                    </div>
                  )
                })
                :
                <TextCom color={theme.textColor}>No Following Found!</TextCom>
              }
              
            </div>
          </div>
           }


            
            
            
          

          {/* <Post />
          <Post sharepost={true} /> */}
        </div>
      </div>
      <PureModal
        replace={true}
        isOpen={blockListModal}
        scrollable={true}
        onClose={() => {
          setBlockListModal(false);
          return true;
        }}
      >

        <div className="modalForm yellow-modalform">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Blocked List</TextCom>
            <br />
            {
              blockList.length > 0 && blockList.map((item,idx)=>(
                <div className="d-flex justify-content-between align-items-center mb-4">
                <div className='d-flex gap-2  justify-content-start align-items-center'>
                <img src={item.to_partner_id.image_1920} width={50} height={50} style={{borderRadius:'50%', objectFit:'cover'}} key={idx} alt="" />
                <TextCom>{item.to_partner_id.name}</TextCom>
                {/* <br /> */}
                </div>
                <ButtonCom bordercolor={'black'} onClick={()=>blockControl(item.to_partner_id.id)}>Unblock</ButtonCom>
                </div>
              ))
            }
          </div>
        </div>
      </PureModal>

      <PureModal
        replace={true}
        isOpen={photosModal}
        scrollable={true}
        onClose={() => {
          setPhotosModal(false);
          return true;
        }}
      >

        <div className="modalForm yellow-modalform">
          <TextCom as='h2' size='40px'>Photos</TextCom>
          <br />
          <div className='photoes-container'>
          {
            imageList && imageList.map((item,idx)=>(
            <>
            <img src={item.image_1920} width={50} height={50} alt={item.name} key={idx} />
            </>
          ))
          }
          </div>
          
        </div>
      </PureModal>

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
              friendList.length > 0 && friendList.map((item,idx)=>(
                <div className='d-flex justify-content-start align-items-center gap-3 mb-3' onClick={()=>{
                  navigate(`/profile/${item.id}/${item.partner_id}`)}}>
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

      <PureModal
        replace={true}
        isOpen={feedbackModal}
        scrollable={true}
        onClose={() => {
          setFeedbackModal(false);
          return true;
        }}
      >

        <div className="modalForm yellow-modalform">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>Feedback To This User</TextCom>
            <br />
            <textarea placeholder="Please Provide Feedback" style={{width:'100%'}} cols={30} rows={20} value={feedbackText} onChange={(e) => setFeedBackText(e.target.value)} className="text-area" />
          <br />
          <ButtonCom bordercolor='black' onClick={()=> sendFeedback()}>Submit</ButtonCom>
          </div>
        </div>
      </PureModal>
        </>
      }
      
    </StyledProfileHome>
  )
}
export { MainProfile }