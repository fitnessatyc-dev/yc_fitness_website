
import { lazy, useLayoutEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import { Img } from 'react-image'
import { Link, useNavigate } from "react-router-dom"
import { CiHeart } from "react-icons/ci";
import { IoIosHeart } from "react-icons/io";

import PureModal from 'react-pure-modal';
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiMessageCircle } from "react-icons/fi";
import { GiCutDiamond } from 'react-icons/gi'
import { RiShareForwardLine } from "react-icons/ri";
import { FaRegEye } from "react-icons/fa";
import { StyledPost } from "../theme"
import { TextCom } from "./TextCom";
import { RxCross2 } from "react-icons/rx";
import ProfileImg from '../../assets/profileimg.svg'
import Motorcycle from '../../assets/motorcycle.svg'
import paris from '../../assets/paris.jpeg'
import ycbanner from '../../assets/ycbanner.jpeg'
import { CheckMediaWidth } from './CheckMediaWidth';
import { PostFuncModal } from './PostFuncModal';
import { SharePreview } from './SharePreview';
import { useDispatch, useSelector } from 'react-redux';
import { getCreateReport, savePost, sendDeletePost, sendWhoReacted, sendWhoShared, sendWhoViewed, unSavePost, userBlockUnblock } from '../store/social/socialSlice';
import { createRemoveReact } from '../store';
import { EditPostModal } from './EditPost';
import { ButtonCom } from './ButtonCom';
import { removeDuplicatesFromArray } from '../utils';
import { memo } from 'react';
import Swal from "sweetalert2"

const SharedPeople = [
  { name: 'Jonh Share', img: '../../assets/profileimg.svg' }
]
const TextWithToggle = ({ text, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const renderText = () => {
    if (isExpanded || text?.length <= maxLength) {
      return text;
    }
    return text?.substring(0, maxLength) + '...';
  };

  return (
    <div>
      <TextCom size={18} color={'#D4AF37'}>{renderText()}</TextCom>
      {text?.length > maxLength && (
        <div className="d-flex align-items-center justify-content-end">
        <button onClick={toggleExpand} style={{backgroundColor : "transparent", border : 'none', color : '#D4AF37'}}>
          {isExpanded ? 'See Less' : 'See More'}
        </button>
        </div>
      )}
    </div>
  );
};
const PostAction = ({ item, loggedPartnerID, sendCreated }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const [reactCount, setReactCount] = useState(item.react_count);
  const [reacted, isReacted] = useState(item.is_react === null ? false : true)
  const [modalData, setModalData] = useState({
    from: "",
    data: [],
    show: false
  })
  const [shareData, setShareData] = useState({
    from: "",
    data: [],
    show: false
  })
  const checkPeople = async (id, from) => {
    const obj = {
      filters: `[('social_post_id','=',${id})]`
    }
    let res;
    let cachedResponse = []

    if (from === 'viewed') {
      res = await dispatch(sendWhoViewed(obj))

    } else if (from === 'shared') {
      const data = {
        filters: `[('share_post_id','=',${id})]`
      }
      res = await dispatch(sendWhoShared(data))
    }
    else {
      res = await dispatch(sendWhoReacted(obj));
    }
    res.payload.data.results.map((item) => {
      cachedResponse.push({
        name: item.partner_id.name,
        img: item.partner_id.img_1920
      })
    })
    setModalData({ from, data: cachedResponse, show: true })
  }
  // const viewedReact = async(id)=>{
  //   const obj = {
  //     filters: `[('social_post_id','=',${id})]`
  //   }
  //   const res = await dispatch(sendWhoReacted(obj));
  //   setModalData({ from: 'reacted', data: ReactPeople, show: true })
  // }

  const CreateRemoveReact = async (social_post_id) => {
    const obj = {
      react_id: 1,
      social_post_id,
      type: "social"
    }
    const res = await dispatch(createRemoveReact(obj))
    console.log('res', res.payload)
    if (res.payload?.data) {
      setReactCount(reactCount + 1)
    } else {
      setReactCount(reactCount - 1)

    }
    isReacted((prev) => !prev);
    // setisReacted((prev) => !prev);
  }
  // const checkSharedPeople = async
  const goTo = () => {
    navigate(`/post/post-detail/${item.id}`, { state: item })
  }
  return (
    <div className="d-flex justify-content-between align-items-center mt-3">
      <div className='d-flex justify-content-start align-items-center gap-3'>

        <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1">
          <IoIosHeart fill={reacted ? 'red' : 'transparent'} stroke={reacted ? 'transparent' : '#D4AF37'} strokeWidth='30px' size={25} onClick={() => CreateRemoveReact(item.id)} />

          <TextCom color={'#D4AF37'} onClick={() => checkPeople(item.id, 'reacted')}>{reactCount}</TextCom>
        </div>

        <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1 c-unset" onClick={() => goTo()}>
          <FiMessageCircle fill='#D4AF37' size={25} />
          <TextCom color={'#D4AF37'}>{item.comment_count}</TextCom>
        </div>
        <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1">
          <RiShareForwardLine fill='#D4AF37' size={25} onClick={() => setShareData({ from: 'sharePost', data: SharedPeople, show: true })} />
          <TextCom color={'#D4AF37'} onClick={() => checkPeople(item.id, 'shared')}>{item.share_count}</TextCom>
        </div>
      </div>
      {/* {
        loggedPartnerID === item.partner_id.id && */}
      <div className="cursor-pointer d-flex justify-content-end align-items-center gap-1 w-100" onClick={() => checkPeople(item.id, 'viewed')}>
        <FaRegEye fill='#D4AF37' size={25} />
        <TextCom color={'#D4AF37'}>{item.view_count}</TextCom>
      </div>
      {/* } */}
      <PostFuncModal from={modalData.from} data={modalData.data} modal={modalData.show} setModal={setModalData} />
      <SharePreview from={shareData.from} sendCreated={sendCreated} itemId={item.id} data={shareData.data} modal={shareData.show} setModal={setShareData} />


    </div>
  )
}



const Post = ({ item, sharepost = false, loggedPartnerID, sendCreated, apiCalling, setOffset,setPostList,setCategory }) => {
  const [modal, setModal] = useState(false);
  const navigate = useNavigate()
  const reportCategory = useSelector((state)=> state.social.reportCategory_data)
  const [reportModal,setReportModal] = useState({
    mode:false,
    item: null
  })
  console.log("post item", item)
  const [reportText,setReportText] = useState('')
  const [choseReportID,setChoseReportID] = useState([])
  const dispatch = useDispatch()
  const [modalEdit, setModalEdit] = useState(false);
  const [editFrom, setEditFrom] = useState('');
  const [editData, setEditData] = useState([])
  const postDelete = async (id) => {
    const res = await dispatch(sendDeletePost(id))
    sendCreated((prev) => !prev)
  }
  const EditPost = (from, item) => {
    setModalEdit(true);
    setEditFrom(from)
    setEditData(item)
  }
  const ReportPost =async ()=>{
    const obj = {
      social_post_id: reportModal.item.id,
      name: reportText,
      categ_id: choseReportID
    }
    const res = await dispatch(getCreateReport(obj))
    setReportModal({mode:false,item:null})
    setReportText('')
    setChoseReportID([])
  }
  const checkReportCategory = (val)=>{
    let obj = []

    if(choseReportID.includes(val)){
      choseReportID.filter((item)=> item !== val ? obj.push(item) : null)
    }else{
      obj = [...choseReportID,val]
    }
    setChoseReportID(obj)
  }
  console.log(choseReportID,'dataaa')
  console.log('itemmm',item)

  const blockControl = async (id) =>{
    const obj = {
      "action": "create",
      "block_partner_id": id
    }
    const res = await dispatch(userBlockUnblock(obj))
    // setBlockListModal(false)
    // console.log(res.payload.isFullFilled)
    if(res.payload.isFullFilled){
      setOffset(0)
      setPostList([])
      apiCalling()
    }

  }

  // console.log("partner id",loggedPartnerID, item.partner_id.id)

  const saveControl = async (id, action) => {
    const obj = {
      social_post_id : Number(id)
    }
    if(action === 'save'){
      const res = await dispatch(savePost(obj))
      console.log(res)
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
          title: "Successfully saved post!!"
        });
      }

    }

    if(action === 'unsave'){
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
      
    }
  }

    setOffset(0)
    setPostList([])
    apiCalling()
    
    
  }
  return (
    <StyledPost>
      <div className="post position-relative">
        {
          sharepost &&
          <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
            <div className='d-flex justify-content-start align-items-center gap-2' onClick={()=>navigate(`/profile/${item.create_uid}/${item.partner_id?.id}`)}>
              <Img src={item.partner_id?.image_1920} alt="" width={50} height={50} style={{borderRadius:'50%'}}/>
              {/* <img src={item.partner_id?.image_1920} alt="" width={50} height={50} /> */}
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <TextCom color={'#D4AF37'} size={20}>{item.partner_id.name}</TextCom>
                  {/* <GiCutDiamond fill="#b9f2ff " /> */}
                </div>
                <TextCom color={'#D4AF37'} size={16}>{item.create_date}</TextCom>
              </div>
            </div>
              <div className='hover-func'>
                {/* <BsThreeDotsVertical fill='#D4AF37' size={25} /> */}
                <div className="comment-func-block">
           {
              Number(loggedPartnerID) === Number(item.partner_id.id) ?
              <>
                  <TextCom size={16} className={'fw-bold'} onClick={() => EditPost('shared-post', item)}>Edit</TextCom>
                  <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => postDelete(item.id)}>Delete </TextCom>
                  </>
                  :
                  <TextCom size={16} className={'fw-bold'} onClick={() => setReportModal({mode:true,item})}>Report</TextCom>

          } 
                </div>
              </div>
          </div>
        }
        {
          sharepost &&
          <div className='mt-5 mx-3'>
            <TextWithToggle text={item.caption ? item.caption : ''} maxLength={100} />

          </div>
        }
        <div className={`d-flex flex-column ${sharepost && 'post mt-3'}`}>
          <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
            <div className='d-flex justify-content-start align-items-start gap-2 w-100'>
              {/* <Img
                src={sharepost ? item.share_post_id.partner_id?.image_1920 : item.partner_id?.image_1920} alt="" width={50} height={50}
                loader={<h1>Hey</h1>}
                decode={true}
                loading='lazy'
                imgPromise={() => {
                  return new Promise((resolve, reject) => {
                    setTimeout(() => {
                      resolve(sharepost ? item.share_post_id.partner_id?.image_1920 : item.partner_id?.image_1920)
                    }, 1000)
                  })
                }}
              /> */}

              <img src={sharepost ? item.share_post_id.partner_id?.image_1920 : item.partner_id?.image_1920} alt="" width={50} height={50} className='cursor-pointer'  onClick={()=>navigate(`/profile/${sharepost ? item.share_post_id?.create_uid : item.create_uid}/${sharepost ? item.share_post_id.partner_id?.id : item.partner_id?.id}`)} style={{borderRadius:'50%'}}/>
              <div className="d-flex justify-content-start align-items-start flex-column gap-1 w-100">
                <div className="d-flex justify-content-between align-items-center gap-1 cursor-pointer w-100" onClick={()=>navigate(`/profile/${sharepost ? item.share_post_id?.create_uid : item.create_uid}/${sharepost ? item.share_post_id.partner_id?.id : item.partner_id?.id}`)}>
                  <TextCom color={'#D4AF37'} size={20}>{sharepost ? item.share_post_id.partner_id?.name : item.partner_id.name}</TextCom>
                 <div className='position-absolute' style={{top:'15px',right:'10px'}}>
                 {item.view_type === 'public' ? <>&#x1F310;</> : item.view_type === 'friend' ? <> &#129485;</> : <>&#128274;</> }
                 </div>
                 
                  {/* <GiCutDiamond fill="#b9f2ff " /> */}
                </div>
                {/* <br /> */}
                <TextCom color={'#D4AF37'} size={16}>{sharepost ? item.share_post_id?.create_date : item.create_date}</TextCom>
                {/* <TextCom color={'#D4AF37'} size={16}>{sharepost ? item.share_post_id?.caption : item.caption}</TextCom> */}
                <TextWithToggle text={sharepost ? item.share_post_id?.caption : item.caption} maxLength={100} />
              </div>
            </div>
              <div style={{position:'absolute',top:'14px',right:'26px'}}>
              <div className='position-relative hover-func'>
                <BsThreeDotsVertical fill='#D4AF37' size={25} />
            {
               Number(loggedPartnerID) === Number(item.partner_id.id) ?
                <div className="comment-func-block">
                  <TextCom size={16} className={'fw-bold'} onClick={() => EditPost('own', item)}>Edit</TextCom>
                  <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => postDelete(item.id)}>Delete </TextCom>
                </div>
                :
                <div className="comment-func-block">
                  {
                    item.is_save ? <TextCom size={16} className={'fw-bold blocked'} onClick={() => saveControl(item.saved_post_id,"unsave")}>Unsave Post</TextCom>
                    :
                    <TextCom size={16} className={'fw-bold blocked'} onClick={() => saveControl(item.id,"save")}>Save Post</TextCom>
                  }
                  
                  <TextCom size={16} className={'fw-bold blocked'} onClick={() => blockControl(item.partner_id.id)} >Block</TextCom>
                  <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => setReportModal({mode:true,item})}>Report</TextCom>
                </div>
            }
              </div>
              </div>
          </div>
          <div>
            <div className='cursor-pointer'>
              <Carousel
                emulateTouch={false}
                dynamicHeight={false}
                showIndicators={false}
                showThumbs={false}
                infiniteLoop={true}
                onClickItem={() => setModal(true)}
              // renderItem={customeRenderItem}
              >
                {
                  item.share_post_id.id === null ?
                    item.media_line.length > 0 && item.media_line.map((img, idx) => (

                      img.image !== null ?
                        <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                          <img src={img?.image} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        :
                        <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                          <div className="d-flex justify-content-center align-items-center h-100">
                            <video src={img?.video} width={'100%'}></video>
                          </div>
                        </div>
                    ))
                    :
                    item.share_post_id.media_line.length > 0 && item.share_post_id.media_line.map((img, idx) => (

                      img.image !== null ?
                        <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                          <img src={img?.image} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        :
                        <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                          <div className="d-flex justify-content-center align-items-center h-100">
                            <video src={img?.video} width={'100%'}></video>
                          </div>
                        </div>
                    ))
                }
                {/* <div className='my-slide image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../assets/paris.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  <p className="legend">Legend 1</p>
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../assets/ycbanner.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../assets/pushup.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div> */}
                {/* <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <div className="d-flex justify-content-center align-items-center h-100">
                    <video src="../../assets/gymvideo.mp4" width={'100%'}></video>
                  </div>
                </div> */}
              </Carousel>
            </div>
            {
              !sharepost &&
              <PostAction item={item} loggedPartnerID={loggedPartnerID} sendCreated={sendCreated} />
            }
          </div>
        </div>
        {
          sharepost &&
          <PostAction item={item} loggedPartnerID={loggedPartnerID} sendCreated={sendCreated} />

        }
      </div>

      <PureModal
        replace={true}
        isOpen={reportModal.mode}
        scrollable={true}
        onClose={() => {
          setReportModal({mode:false,item:null});
          return true;
        }}
      >

        <div className="modalForm report-modal">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>Select Report Category</TextCom>
            <br />
            {/* <br /> */}
            {
              reportCategory.data.results.map((item,idx)=>(
                <>
                <input type="checkbox" name={item.name} value={item.id} onClick={(e)=> checkReportCategory(Number(e.target.value))}/>{" "}{item.name} <br/>
                </>
              ))
            }
            <textarea placeholder="Please Provide Report" cols={30} rows={20} value={reportText} onChange={(e) => setReportText(e.target.value)} className="text-area" />
          <ButtonCom bordercolor='black' onClick={()=> ReportPost()}>Submit</ButtonCom>
          </div>
        </div>
      </PureModal>



      <PureModal
        replace={true}
        isOpen={modal}
        scrollable={true}
        onClose={() => {
          setModal(false);
          return true;
        }}
      >

        <div className="modalForm">
          <div className="d-flex justify-content-center align-items-center cross-sign" onClick={() => { setModal(false); return true }}>
            <RxCross2 size={25} />
          </div>

          <div className='cursor-pointer'>
            <Carousel
              emulateTouch={true}
              dynamicHeight={false}
              showIndicators={false}
              showThumbs={false}
              infiniteLoop={true}
            // onClickItem={() => setModal(true)}
            // renderItem={customeRenderItem}
            >
              {
                item.share_post_id.id === null ?
                  item.media_line.length > 0 && item.media_line.map((img, idx) => (

                    img.image !== null ?
                      <div onClick={() => { setModal(false); return true }}>
                        <div className='my-slide image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center', zIndex: '30' }}>
                          <img src={img.image} style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
                          {/* <p className="legend">Legend 1</p> */}
                        </div>
                      </div>
                      :
                      <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                        <div className="d-flex justify-content-center align-items-center h-100">
                          <video src={img.video} controls width={'90%'}></video>
                        </div>
                        <div className="custom-absolute" onClick={() => { setModal(false); return true }} />
                      </div>

                  ))
                  :
                  item.share_post_id.media_line.length > 0 && item.share_post_id.media_line.map((img, idx) => (

                    img.image !== null ?
                      <div onClick={() => { setModal(false); return true }}>
                        <div className='my-slide image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center', zIndex: '30' }}>
                          <img src={img.image} style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
                          {/* <p className="legend">Legend 1</p> */}
                        </div>
                      </div>
                      :
                      <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                        <div className="d-flex justify-content-center align-items-center h-100">
                          <video src={img.video} controls width={'90%'}></video>
                        </div>
                        <div className="custom-absolute" onClick={() => { setModal(false); return true }} />
                      </div>

                  ))
              }
              {/* <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <img src="../../assets/ycbanner.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
              </div>
              <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <img src="../../assets/pushup.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
              </div> */}


            </Carousel>
          </div>
        </div>
      </PureModal>

      <EditPostModal modal={modalEdit} setModal={setModalEdit} from={editFrom} data={editData} setSendCreated={sendCreated} apiCalling={apiCalling} setOffset={setOffset} setPostList={setPostList} setCategory={setCategory} sharedPost={sharepost} />
    </StyledPost>
  )
}

export { Post }