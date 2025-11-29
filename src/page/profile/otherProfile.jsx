import { lazy, useCallback, useEffect, useState } from 'react';
import { BsFillPeopleFill } from "react-icons/bs";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaThumbsUp, FaUsersRays, FaUsersRectangle } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { IoMdPhotos } from "react-icons/io";
import { StyledProfileHome } from '../../theme'
import SquareAungAung from '../../../assets/sqaungaung.svg'
import PureModal from 'react-pure-modal';

import { TextCom, ButtonCom, Post, ProfileBlock } from '../../component'
import { useDispatch, useSelector } from 'react-redux';
import { GetOtherUser, followerList, followingList, getCheckFriendList, getMainPost, getPartnerImage, sendFeedBack } from '../../store';
import { Link, redirect, useNavigate, useParams } from 'react-router-dom';
import { FaSearch } from 'react-icons/fa';
import { RiSortAsc } from 'react-icons/ri';
import { useTheme } from 'styled-components';

const OtherProfile = () => {
  const theme = useTheme()
  const dispatch = useDispatch()
  const {userID:otherUserID, partnerID:otherPartnerID} = useParams()
  const userData = useSelector((state) => state.auth.user_data);
  const [postData, setPostData] = useState([])
  const [friendList,setFriendList] = useState([])
  const [makeFunc, setMakeFunc] = useState(false)
  const [friendListsModal,setFriendListModal] = useState(false)
  const [feedbackModal,setFeedbackModal] = useState(false)
  const [feedbackText,setFeedBackText] = useState('')
  const [imageList,setImageList]=useState([])
  const [photosModal,setPhotosModal] = useState(false)
  const navigate = useNavigate()

  const [followers , setFollowers] = useState([])
  const [following , setFollowing] = useState([])

  const [followingSearch, setFollowingSearch] = useState("")
  const [followersSearch, setFollowersSearch] = useState("")

  const [currentTab, setCurrentTab] = useState("posts")
  const [loading, setLoading] = useState(true)
  let feedbackTxt = ''
  const apiCalling = async () => {
    const obj = {
      filters: `[('partner_id','=',${otherPartnerID})]`,
      
      order: "create_date desc"
    }
    const resss = await dispatch(GetOtherUser(otherUserID))
   
    const result = await dispatch(getMainPost(obj))
  
    setPostData(result.payload.data.results)
  }
  const FriendListApiCalling = async ()=>{
    const res =await dispatch(getCheckFriendList(userData.id))
  }
  const showFollowers = async () => {
    setCurrentTab("followers")
  }
  const showFollowing = async () => {
    setCurrentTab("following")
  }
  useEffect(() => {
    apiCalling()
  }, [makeFunc])
  
  
  const sendFeedbackReq =async (val)=>{
    if(val){
      
      feedbackTxt = val;
      return
    }
    const obj ={
      name: feedbackTxt,
      to_partner_id: otherPartnerID
    }
    const res = await dispatch(sendFeedBack(obj))
    setFeedbackModal(false)
    setFeedBackText('')
  }
  const CheckPhotos = async ()=>{
    const obj = {
      filters: `[('id','=',${otherPartnerID})]`,
      
      order: "create_date desc"
    }
    const res = await dispatch(getPartnerImage(obj))
    if(res.payload.data.result.length > 0){
      setPhotosModal(true)
    }
    setImageList(res.payload.data.result)
    console.log('res =>>',res)
  }

  const fetchFollowers = async () => {
      const obj = {
        "offset":0,
        "limit":10,
        "user_id" : Number(otherUserID),
        "search_name":followersSearch
      }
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
      "user_id" : Number(otherUserID),
      "search_name":followingSearch
    }
    const res = await dispatch(followingList(obj))
    console.log("following",res)
    if(res.payload.isFullFilled){
      setFollowing(res.payload.data)
    }
  }

    useEffect(() => {
      const fetchAll = async () => {
        setLoading(true)
        try {
          // Redirect to /profile if same user
          if (
            Number(userData.id) === Number(otherUserID) &&
            Number(userData.partner_id) === Number(otherPartnerID)
          ) {
            navigate("/profile")
            return
          }

          // Run all API calls in parallel
          await Promise.all([
            apiCalling(),
            FriendListApiCalling(),
            fetchFollowers(),
            fetchFollowing(),
          ])
        } catch (err) {
          console.error("Error fetching data:", err)
        } finally {
          setLoading(false)
        }
      }

      fetchAll()
    }, [otherUserID, otherPartnerID])
  
  return (
    <StyledProfileHome>
      {
        loading ? <TextCom>Loading...</TextCom> : 
        <>
          <ProfileBlock otherProfile={true} getFriendList={setFriendList} fetchFollowers={fetchFollowers}/>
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
          <div className="friend"  key={idx} onClick={()=>navigate(`/profile/${item.id}/${item.partner_id}`)}>
            <img src={item.image_1920} width={80} height={80} style={{objectFit : 'cover'}} alt="" />
            <TextCom color={theme.textColor}>{item.name}</TextCom>
          </div>
            ))
          }
        </div>
        <div className="function d-flex justify-content-start align-items-center gap-2 mb-3">
          {/* <Link to='/profile'> */}
          <ButtonCom icon={<IoMdPhotos size={25} />} className='py-1' onClick={()=>CheckPhotos()}>&nbsp;Photos&nbsp;</ButtonCom>
          {/* </Link> */}
          {/* <ButtonCom icon={<MdBlock size={25} />} className='py-1'>Blocked&nbsp;</ButtonCom> */}
          <ButtonCom icon={<FaThumbsUp size={25} />} className='py-1' onClick={()=> setFeedbackModal(true)}>FeedBack</ButtonCom>
          <ButtonCom icon={<FaUsersRays size={22} />} className='py-1' onClick={()=>showFollowers()}>Followers</ButtonCom>
          <ButtonCom icon={<FaUsersRectangle size={22} />} className='py-1' onClick={()=>showFollowing()}>Following</ButtonCom>
        </div>

        {
          imageList && imageList.map((item,idx)=>(
            <>
            <img src={item.image_1920} width={50} height={50} alt={item.name} key={idx} />
            </>
          ))
        }
        {
            currentTab === "posts" && <div className="post-and-activites">
            <TextCom color={theme.textColor} className={'mb-3'}>Posts and activities</TextCom>
  
            {
  
              postData && postData.map((item) => (
                <Post item={item} sharepost={item.share_post_id.id !== null ? true : false} loggedPartnerID={userData?.partner_id} sendCreated={setMakeFunc} />
              ))
            }
  
            {/* <Post />
            <Post sharepost={true} /> */}
          </div>
          }

          {
            currentTab === "followers" && 
            <>
            <TextCom color={theme.textColor} className={'mb-3'}>Followers</TextCom>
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
            </>
          }
          {
            currentTab === "following" && 
            <>
            <TextCom color={theme.textColor} className={'mb-3'}>Following</TextCom>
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
                        
                        </div>
                        </div>
                      )
                    })
                    :
                    <TextCom color={theme.textColor}>No Following Found!</TextCom>
                  }
                  
                </div>
              </div>
            </>
          }
        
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
              friendList.length > 0 && friendList.map((item,idx)=>(
                <div className='d-flex justify-content-start align-items-start gap-3 mb-3' onClick={()=>{
                  setFriendListModal(false)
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
        isOpen={feedbackModal}
        scrollable={true}
        onClose={() => {
          setFeedbackModal(false);
          return true;
        }}
      >

        <div className="modalForm">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>Feedback To This User</TextCom>
            <br />
            <textarea placeholder="Please Provide Feedback" style={{width:'100%'}} cols={30} rows={20} onChange={(e)=> sendFeedbackReq(e.target.value)} className="text-area" />
          <br />
          <ButtonCom bordercolor='black' onClick={()=> sendFeedbackReq()}>Submit</ButtonCom>
          </div>
        </div>
      </PureModal>
        </>
      }
      
    </StyledProfileHome>
  )
}
export { OtherProfile }