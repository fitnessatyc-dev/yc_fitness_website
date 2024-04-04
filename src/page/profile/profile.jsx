import { useCallback, useEffect, useState } from 'react';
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
import { getBlockList, getCheckFriendList, getMainPost, getPartnerImage, sendFeedBack, userBlockUnblock } from '../../store';
import { useNavigate, useParams } from 'react-router-dom';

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
  const [feedbackModal,setFeedbackModal] = useState(false)
  const [blockList,setBlockList] = useState([])
  const [feedbackText,setFeedBackText] = useState('')
  const [imageList,setImageList]=useState([])
  const apiCalling = async () => {
    const obj = {
      filters: `[('partner_id','=',${userData?.partner_id})]`,
      // "offset": 3,
      // "limit": 10,
      order: "create_date desc"
    }
    const result = await dispatch(getMainPost(obj))
    setPostData(result.payload.data.results)
  }
  const FriendListApiCalling = async ()=>{
    const res =await dispatch(getCheckFriendList(userData.id))
  }
  console.log('friendList',friendList)
  useEffect(() => {
    apiCalling()
  }, [makeFunc])
  useEffect(() => {
    apiCalling()
    FriendListApiCalling()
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

  const CheckPhotos = async ()=>{
    const obj = {
      filters: `[('id','=',${userData.partner_id})]`,
      // id is partner id.
      offset: 0,
      limit: 2,
      order: "create_date desc"
    }
    const res = await dispatch(getPartnerImage(obj))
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
  return (
    <StyledProfileHome>
      <ProfileBlock getFriendList={setFriendList}/>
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
          <div className="friend cursor-pointer" key={idx} onClick={()=>navigate(`/profile/${item.id}/${item.partner_id}`)}>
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
          <ButtonCom icon={<MdBlock size={25} />} className='py-1' onClick={()=>ShowBlockList()}>Blocked&nbsp;</ButtonCom>
          {/* <ButtonCom icon={<FaThumbsUp size={25} />} className='py-1' onClick={()=> setFeedbackModal(true)}>FeedBack</ButtonCom> */}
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
        isOpen={blockListModal}
        scrollable={true}
        onClose={() => {
          setBlockListModal(false);
          return true;
        }}
      >

        <div className="modalForm">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Blocked List</TextCom>
            <br />
            {
              blockList.length > 0 && blockList.map((item,idx)=>(
                <div className="d-flex justify-content-between align-items-start">
                <div className='d-flex gap-2 mb-4 justify-content-start align-items-center'>
                <img src={item.to_partner_id.image_1920} width={50} height={50} style={{borderRadius:'50%'}} key={idx} alt="" />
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
            <textarea placeholder="Please Provide Feedback" style={{width:'100%'}} cols={30} rows={20} value={feedbackText} onChange={(e) => setFeedBackText(e.target.value)} className="text-area" />
          <br />
          <ButtonCom bordercolor='black' onClick={()=> sendFeedback()}>Submit</ButtonCom>
          </div>
        </div>
      </PureModal>
    </StyledProfileHome>
  )
}
export { MainProfile }