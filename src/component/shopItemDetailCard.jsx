
import { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import { Link, useNavigate } from "react-router-dom"
import ImageUploading from 'react-images-uploading';
import { IoIosHeart } from "react-icons/io";
import { IoIosSend } from "react-icons/io";
import { HiPencil } from "react-icons/hi";
import { IoTrashBin } from "react-icons/io5";
import PureModal from 'react-pure-modal';
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiMessageCircle } from "react-icons/fi";
import { GiCutDiamond } from 'react-icons/gi'
import { RiShareForwardLine } from "react-icons/ri";
import { FaRegEye } from "react-icons/fa";
import { StyledPost, StyledShopItemDetailCard } from "../theme"
import { TextCom } from "./TextCom";
import { MdCancel } from 'react-icons/md'
import { RxCross2 } from "react-icons/rx";
import { CheckMediaWidth } from './CheckMediaWidth';
import { PostFuncModal } from './PostFuncModal';
import { SharePreview } from './SharePreview';
import ErkeShoes from '../../assets/erkeshoes.svg'
import { useDispatch, useSelector } from 'react-redux';
import { commentList, createRemoveReact, deletePost, editPost, getSingleShop, mainCommentCreate, reactedList } from '../store';
import { CommentSection } from './Comment';
import { ButtonCom } from './ButtonCom';
import { Mention, MentionsInput } from 'react-mentions';
import { useTheme } from 'styled-components';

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
      <TextCom size={18} color={'black'}>{renderText()}</TextCom>
      {text?.length > maxLength && (
        <div className="d-flex align-items-center justify-content-end">
        <button onClick={toggleExpand} style={{backgroundColor : "transparent", border : 'none', color : 'black'}}>
          {isExpanded ? 'See Less' : 'See More'}
        </button>
        </div>
      )}
    </div>
  );
};


const PostAction = ({ react_count, comment_count, share_count, shop_post_id, partnerID,reacted,CallShopDetails,data }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const userData = useSelector((state) => state.auth.user_data);
  const [isReacted, setisReacted] = useState(reacted);
  // console.log("single shop", isReacted)
  const [reactedPeople, setReactedPeople] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [images, setImages] = useState([]);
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
  const [editPostData, seteditPostData] = useState({
    caption: data.caption ? data.caption : "",
    price: data.price,
    view_type: "",
    currency: "ks",
  })
 


  useEffect(() => {
    setisReacted(reacted)
  } , [reacted])

  const CreateRemoveReact = async () => {
    const obj = {
      react_id: 1,
      shop_post_id,
      type: 'shop'
    }
    const res = await dispatch(createRemoveReact(obj))
    // setisReacted((prev) => !prev);
    console.log("single" ,res.payload)
    if(res.payload.isFullFilled){
      CallShopDetails()
    }

  }
  const deletePostFunc = async () => {
    const res = await dispatch(deletePost(shop_post_id)).then(async (res) => {
      navigate(-1)
    })
  }
  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList, addUpdateIndex);
    setImages(imageList);
  };
  const Submit = async () => {
    const obj = {
      caption: editPostData?.caption,
      price: editPostData?.price,
      view_type: editPostData?.view_type,
      currency: editPostData?.currency,
      media_line: [],
      shopID: shop_post_id
    }
    images.map((img) => {
      obj.media_line.push({ image: img.data_url?.split(',')[1] })
    })
    const res = await dispatch(editPost(obj)).then(async (res) => {
      navigate(-1)
      setShowModal(false)
    });
    console.log({ editPostData, images })
  }

  return (
    <div className="bgColor py-2 d-flex justify-content-between align-items-center mt-3 ">
      {/* <div className='d-flex justify-content-start align-items-center gap-3'> */}
      <div className="d-flex justify-content-between align-items-center w-100">
        <div className='d-flex justify-content-start align-items-center gap-2'>
          <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1">
            <IoIosHeart fill={isReacted === true ? 'red' : 'transparent'} strokeWidth='30px' size={25} onClick={() => CreateRemoveReact()} />
            <TextCom onClick={() => [setModalData({ from: 'reacted', data: reactedPeople, show: true })]}>{react_count}</TextCom>
          </div>

          <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1 c-unset">
            <FiMessageCircle size={25} />
            <TextCom>{comment_count}</TextCom>
          </div>
          {/* <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1">
            <RiShareForwardLine size={25} onClick={() => setShareData({ from: 'sharePost', data: SharedPeople, show: true })} />
            <TextCom onClick={() => setModalData({ from: 'shared', data: SharedPeople, show: true })}>{share_count}</TextCom>
          </div> */}
        </div>
        {
          Number(partnerID) === Number(userData.partner_id) &&
          <div className="cursor-pointer three-dot-hover" style={{zIndex : 100}}>
          <BsThreeDotsVertical size={25} />
          <div className='setting cursor-pointer'>
            <div className="d-flex mx-3 justify-content-center align-items-center gap-2" onClick={() => setShowModal(true)}>
              <HiPencil />
              <TextCom size='16'>Edit</TextCom>
            </div>
            <hr style={{ margin: 0 }} />
            <div className="d-flex mx-3 justify-content-center align-items-center gap-2" onClick={() => deletePostFunc()}>
              <IoTrashBin />
              <TextCom size='16'>Delete</TextCom>
            </div>
          </div>
        </div>
        }
        
        {/* </div> */}

      </div>
      <PostFuncModal from={modalData.from} data={modalData.data} modal={modalData.show} setModal={setModalData} />
      <SharePreview from={shareData.from} data={shareData.data} modal={shareData.show} setModal={setShareData} />
      <PureModal
        replace={true}
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-between align-items-center headerOfmodal">
            <TextCom className={'fw-bold'} size={22}>Fill required fields to edit post</TextCom>
            <div className="cursor-pointer">
              <RxCross2 size={20} onClick={() => setShowModal(false)} className="" />
            </div>

          </div>
          <div className="px-4 py-4">

            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom>Post Caption :</TextCom>
              <div className="input-style border-custom-dark">
                <input
                  type="text"
                  id="caption"
                  name="caption"
                  value={editPostData.caption}
                  style={{color : "black"}}
                  onChange={(e) => seteditPostData({ ...editPostData, caption: e.target.value })}
                />
              </div>
            </div>
            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom>Price :</TextCom>
              <div className="input-style border-custom-dark">
                <input
                  type="text"
                  id="price"
                  name="price"
                  value={editPostData.price}
                  style={{color : "black"}}
                  onChange={(e) => seteditPostData({ ...editPostData, price: e.target.value })}
                />
              </div>
            </div>

            <div className="flex-input d-flex justify-content-between mb-5 mt-3">
              <TextCom>Shop Image : </TextCom>
              <ImageUploading
                multiple
                value={images}
                onChange={onChange}
                maxNumber={10}
                dataURLKey="data_url"
              >
                {({
                  onImageUpload,
                  isDragging,
                  dragProps,
                }) => (
                  <div className="upload__image-wrapper">
                    <ButtonCom
                      style={isDragging ? { color: 'red' } : undefined}
                      onClick={onImageUpload}
                      {...dragProps}
                      borderColor='black'

                    >
                      Choose Image
                    </ButtonCom>
                  </div>
                )}
              </ImageUploading>
            </div>
            <ImageUploading
              multiple
              value={images}
              onChange={onChange}
              maxNumber={5}
              dataURLKey="data_url"
            >
              {({
                imageList,
                onImageUpdate,
                onImageRemove,
              }) => (
                <div className="container">
                  <div className="row">
                    {
                      imageList && imageList.map((image, index) => (
                        <section className='col-md-2 mb-3 img-style' key={index}>
                          <div key={index} className="image-item">
                            <img src={image['data_url']} alt="" width={40} height={40} className="img-fluid" />
                            <div className="image-item__btn-wrapper">
                              <ButtonCom icon={<MdCancel />} bgColor='transparent' className='cross-button' onClick={() => onImageRemove(index)} />
                              {/* <button onClick={() => onImageUpdate(index)}>Update</button>
                          <button onClick={() => onImageRemove(index)}>Remove</button> */}
                            </div>
                          </div>
                        </section>
                      ))
                    }

                  </div>
                </div>
                // {/* </div> */}
              )}
            </ImageUploading>

            <div className="d-flex justify-content-center align-items-center gap-3">
              <ButtonCom borderColor='black' className='px-4' onClick={() => Submit()}>Submit</ButtonCom>
              <ButtonCom borderColor='black' className='px-4' onClick={() => setShowModal(false)}>Reset</ButtonCom>
            </div>
          </div>
        </div>
      </PureModal>
    </div>
  )
}

const ShopItemDetailCard = ({ data }) => {
  console.log('shop post data', data)
  const shopid = data.id
  
  const dispatch = useDispatch();
  const [modal, setModal] = useState(false);
  const [imgData, setImgData] = useState()
  const [mainCommet, setmainComment] = useState()
  const [listComment, setListComment] = useState([])
  const [shopPostDetails, setShopPostDetails] = useState({})
  const userData = useSelector((state) => state.auth.user_data);
  const theme = useTheme();

  const [commentText, sentCommentText] = useState('')
  const [commentPlainText, sentCommentPlainText] = useState('')

  const [friendList,setFriendList] = useState([])

  const friendListFunc = async ()=>{
    const res = await dispatch(getCheckFriendList(userData.id))
    // console.log("mention", res.payload.isFullFilled)
    if(res.payload.isFullFilled){
      const friends = res.payload.data.results.map(item => ({
        id: item.id.toString(),
        display: item.name
      }));
      console.log("mention", friends)
      setFriendList(friends)
    }
  }


  const CallListComment = async () => {
    const obj = {
      filters: `[('shop_post_id','=',${shopid})]`
    }
    const result = await dispatch(commentList(obj))
    let resultObj = []
    const data = result.payload?.data?.results;
    setListComment(data)
    console.log('commentList', resultObj)
  }

  const CallShopDetails = async () => {
    const obj = {
      filters: `[('id','=',${shopid})]`
    }
    const result = await dispatch(getSingleShop(obj))
    const data = result.payload?.data?.results ;
    console.log('single shop', data)
    if(result.payload?.data?.results && result.payload?.data?.results.length > 0){

      setShopPostDetails(data[0])
    }
  }
  useEffect(() => {
    CallListComment()
    CallShopDetails()
    friendListFunc()
  }, [])


  const ImageRenderer = (carousel) => {
    let obj = []
    if (carousel) {
      data?.media_line.map((item, idx) => {
        obj.push(<div onClick={() => { setModal(false); return true }}>
          <div className='my-slide image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center', zIndex: '30' }}>
            <img src={item.image} />
          </div>
        </div>)
      })
      return obj
    } else {
      data?.media_line.map((item, idx) => {
        obj.push(<div className='my-slide image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
          <img src={item.image} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
        </div>)
      })
      return obj;
    }
  }
  const sendMainComment = async () => {
    const obj = {
      name: mainCommet,
      mentioned_users: null,
      shop_post_id: data.id
    }
    const result = await dispatch(mainCommentCreate(obj));
    setmainComment('');
    CallListComment()
  }


  return (
    <StyledShopItemDetailCard>
      <div className="shop-item-detail-card mt-3">
        <div className={`d-flex flex-column`}>
          <div className='bgColor text-head d-flex flex-column justify-content-between align-items-start mb-2 pt-3'>
            {/* <TextCom size={24}>{data?.caption}</TextCom> */}
            <TextWithToggle text={data?.caption ? data.caption : ''} maxLength={100} />
            <TextCom>{data?.price} {data?.currency}</TextCom>
          </div>
          <div>
            <div className='cursor-pointer mx-3'>
              <Carousel
                emulateTouch={false}
                dynamicHeight={false}
                showIndicators={false}
                showThumbs={false}
                infiniteLoop={true}
                onClickItem={() => setModal(true)}
              // renderItem={customeRenderItem}
              >
                {ImageRenderer()}
                {/* <div className='my-slide image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../../../assets/erkeshoes.svg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../../../assets/ycbanner.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../../../assets/pushup.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                </div> */}
                {/* <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <div className="d-flex justify-content-center align-items-center h-100">
                    <video src="../../../../assets/gymvideo.mp4" width={'100%'}></video>
                  </div>
                </div> */}
              </Carousel>
            </div>
            <PostAction react_count={shopPostDetails ? shopPostDetails.react_count : ''} comment_count={shopPostDetails ? shopPostDetails.comment_count : ''} share_count={shopPostDetails ? shopPostDetails.share_count : ''} shop_post_id={shopPostDetails ? shopPostDetails.id : ''} partnerID = {shopPostDetails.partner_id?.id} reacted={shopPostDetails ? shopPostDetails.is_react : ''} CallShopDetails={CallShopDetails} data = {data} />
            <div className="add-comment mt-3 mx-3 mb-3">
              <div className="d-flex justify-content-between align-items-center gap-2">
                <textarea placeholder="Add a comment..." className="text-area" value={mainCommet} onChange={(e) => setmainComment(e.target.value)} />
                {/* <MentionsInput placeholder="Add a comment..." value = {commentText} className="text-area" onChange={(event, newValue, newPlainTextValue, mentions) => {
                  sentCommentText(event.target.value)
                  sentCommentPlainText(newPlainTextValue)
                  let mentioned_users = []
                  if(mentions && mentions.length > 0){
                    mentioned_users = mentions.map(mention => mention.display)
                    mentioned_users = [...new Set(mentioned_users)]
                  }
                  console.log("mention", mentions)
                  setMentionedUsers(mentioned_users)
                  }} >
                  <Mention data={friendList} markup='@[__display__](__id__)' appendSpaceOnAdd = 'true' displayTransform={(id, display) => {return `@${display}`}} onAdd={(id, display, startPos, endPos) => {
                    // console.log(id)
                  }}/>
                </MentionsInput> */}
                <IoIosSend fill={theme.textColor} size={30} onClick={() => sendMainComment()} className='cursor-pointer' />
              </div>

              <CommentSection listComment={listComment} callList={CallListComment} type='shop' />
            </div>
          </div>
        </div>
      </div>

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
              {ImageRenderer(true)}
              {/* <div onClick={() => { setModal(false); return true }}>
                <div className='my-slide image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center', zIndex: '30' }}>
                  <img src="../../../../assets/erkeshoes.svg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
                </div>
              </div> */}
              {/* <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <img src="../../../../assets/ycbanner.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
              </div>
              <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <img src="../../../../assets/pushup.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
              </div> */}

              {/* <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <div className="d-flex justify-content-center align-items-center h-100">
                  <video src="../../../../assets/gymvideo.mp4" controls width={'90%'}></video>
                </div>
                <div className="custom-absolute" onClick={() => { setModal(false); return true }} />
              </div> */}
            </Carousel>
          </div>
        </div>
      </PureModal>

    </StyledShopItemDetailCard>
  )
}

export { ShopItemDetailCard }