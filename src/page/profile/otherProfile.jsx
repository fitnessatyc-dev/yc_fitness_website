import { lazy, useCallback, useEffect, useState } from 'react';
import { BsFillPeopleFill } from "react-icons/bs";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaThumbsUp } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { IoMdPhotos } from "react-icons/io";
import { StyledProfileHome } from '../../theme'
import SquareAungAung from '../../../assets/sqaungaung.svg'
import PureModal from 'react-pure-modal';

import { TextCom, ButtonCom, Post, ProfileBlock } from '../../component'
import { useDispatch, useSelector } from 'react-redux';
import { GetOtherUser, getCheckFriendList, getMainPost, getPartnerImage, sendFeedBack } from '../../store';
import { useParams } from 'react-router-dom';

const OtherProfile = () => {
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
  let feedbackTxt = ''
  const apiCalling = async () => {
    const obj = {
      filters: `[('partner_id','=',${otherPartnerID})]`,
      // "offset": 3,
      // "limit": 10,
      order: "create_date desc"
    }
    const resss = await dispatch(GetOtherUser(otherUserID))
    // console.log(resss,'ress')
    const result = await dispatch(getMainPost(obj))
    console.log('hello', result)
    setPostData(result.payload.data.results)
  }
  const FriendListApiCalling = async ()=>{
    const res =await dispatch(getCheckFriendList(userData.id))
  }
  useEffect(() => {
    apiCalling()
  }, [makeFunc])
  // console.log('adf', postData)
  useEffect(() => {
    apiCalling()
    FriendListApiCalling()
  }, [])
  
  const sendFeedbackReq =async (val)=>{
    if(val){
      // setFeedBackText(val)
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
      // id is partner id.
    //   offset: 0,
    //   limit: 2,
      order: "create_date desc"
    }
    const res = await dispatch(getPartnerImage(obj))
    setImageList(res.payload.data.result)
    console.log('res =>>',res)
  }
  console.log(imageList,'imageList')
  return (
    <StyledProfileHome>
      <ProfileBlock otherProfile={true} getFriendList={setFriendList}/>
      <div className="news-feed">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3">
            <BsFillPeopleFill fill="#D4AF37" size={25} />
            <TextCom color={'#D4AF37'} size={'20'}>Friends</TextCom>
          </div>
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3 cursor-pointer" onClick={()=>setFriendListModal(true)}>
            <TextCom color={'#D4AF37'} size={'20'}>See all</TextCom>
            <BiRightArrowAlt fill="#D4AF37" size={25} />
          </div>
        </div>
        <div className="friends mb-3">
        {
            friendList.length > 0 && friendList.map((item,idx)=>(
          <div className="friend" key={idx} onClick={()=>navigate(`/profile/${item.id}/${item.partner_id}`)}>
            <img src={item.cover_photo} width={80} height={80} alt="" />
            <TextCom color={'#D4AF37'}>{item.name}</TextCom>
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
        </div>

        {
          imageList && imageList.map((item,idx)=>(
            <>
            <img src={item.image_1920} width={50} height={50} alt={item.name} key={idx} />
            </>
          ))
        }
        <div className="post-and-activites">
          <TextCom color={'#D4AF37'} className={'mb-3'}>Posts and activities</TextCom>

          {

            postData && postData.map((item) => (
              <Post item={item} sharepost={item.share_post_id.id !== null ? true : false} loggedPartnerID={userData?.partner_id} sendCreated={setMakeFunc} />
            ))
          }

          {/* <Post />
          <Post sharepost={true} /> */}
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

        <div className="modalForm">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Friend List</TextCom>
            <br />
            {
              friendList.length > 0 && friendList.map((item,idx)=>(
                <div  className='d-flex justify-content-start align-items-start gap-3 mb-3'>
                <img src={item.cover_photo} width={50}  style={{borderRadius:'50%'}} height='auto' key={idx} alt="" />
                <TextCom>{item.name}</TextCom>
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
    </StyledProfileHome>
  )
}
export { OtherProfile }