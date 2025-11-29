import React, { useEffect, useState } from 'react'
import PureModal from 'react-pure-modal';
import ImageUploading from 'react-images-uploading';
import { ImStarFull } from "react-icons/im";
import { FaPlus } from "react-icons/fa6";
import { ImStarEmpty } from "react-icons/im";
import { AiFillMessage } from "react-icons/ai";
import { TbHomePlus } from "react-icons/tb";
import { FaArrowUp } from "react-icons/fa";
import { RxCross2 } from 'react-icons/rx'
import { MdCancel } from 'react-icons/md'

import { ButtonCom } from './ButtonCom';
import { TextCom } from './TextCom'
import { Link, useNavigate, useParams } from 'react-router-dom';
import { createPost, createShop, rateCheck, rateCreate, rateDelete, updateShop } from '../store';
import { useDispatch, useSelector } from 'react-redux';
import { callGroupChatID } from '../store/chat/chatSlice';
import { HiPencil } from 'react-icons/hi';
import { BsThreeDotsVertical } from 'react-icons/bs';
import Swal from 'sweetalert2';
import { useTheme } from 'styled-components';

const ShopHeader = ({ ownerName, myShop, functionCall,partnerID,shopDetails,fetchShopDetails }) => {
  const { shopID } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate();
  const userData = useSelector((state) => state.auth.user_data);
  const [shopHeaderDetails, setShopHeaderDetails] = useState(shopDetails)
  const [showModal, setShowModal] = useState(false)
  const [changeStar, setChangeStar] = useState(true)
  const [images, setImages] = useState([]);
  const [shopName, setShopName] = useState("")
  const [shopImage, setShopImage] = useState([]);
  const [groupMessageId, setGroupMessageId] = useState('')
  const [updateShowModal, setUpdateShowModal] = useState(false)
  const [giveReviewModal, setGiveReviewModal] = useState(false)
  const [reviewText, setReviewText]=useState("")
  const [newPostData, setNewPostData] = useState({
    caption: "",
    price: "",
    view_type: "",
    currency: "ks",
  })

  const [rating, setRating] = useState(null);
  const [hover, setHover] = useState(null);
  const [totalStars, setTotalStars] = useState(5);
  const theme = useTheme();

  
  useEffect(() => {
    setShopHeaderDetails(shopDetails)
    setShopName(shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].name : "")
    setShopImage([{ data_url: shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].image : "" }])

    console.log("shopDetails",shopDetails)

  },[shopDetails])
  useEffect(() => {
    // const CallApi = async () => {
    //   const result = await dispatch(rateCheck(shopID))
    //   if (await result.payload.data.type === 'create') {
    //     setChangeStar(false)
    //   }
    //   console.log('star result', result)
    // }
    // CallApi()

    const getChatID = async ()=>{
      // if(otherProfile === true){
        const obj = {
          model: "mail.channel",
            method: "channel_get",
            args: {},
            path:"res.partner/im_search",
            kwargs:{
                partners_to:[Number(partnerID)]
            }
        }
        const res = await dispatch(callGroupChatID(obj))
        if(res?.payload?.id) setGroupMessageId(res.payload.id)
        console.log('getChatID',res, obj)
      // }
    }
    getChatID()

  }, [])
  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList);

    setImages(imageList);
  };
  const onEditChange = (imageList, addUpdateIndex) => {
    // data for submit
    // console.log(imageList);

    setShopImage(imageList);
  };
  const Feedback = async () => {
    console.log('first')
    const obj = {
      shop_id: shopID,
      partner_id : userData.partner_id,
      shop_review : reviewText,
      count : rating
    }
    let res;
    // if (changeStar) {
    //   res = await dispatch(rateDelete(shopID));
    // } else {
      // res = await dispatch(rateCreate(obj));
    // }
    // setChangeStar((prev) => !prev)
    if(rating && rating > 0){

      // console.log('obj', obj)
      res = await dispatch(rateCreate(obj));
      // console.log("rate", res)
      if(res.payload.isFullFilled){
        setGiveReviewModal(false)
        fetchShopDetails()
      }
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
      // console.log('formData',formData)
      Toast.fire({
        icon: "error",
        title: "Rating must be 1 minimum!"
      });
    }
    // setSwalProps({
    //   show: true,
    //   didClose: () => {
    //     setSwalProps({ ...swalProps, show: false })
    //   }
    // })
    ;
  }

  const CreateUpdateShop = () => {
    // setIsCreate(value);
    setUpdateShowModal(true)
  }
  const Submit = async () => {
    const obj = {
      caption: newPostData?.caption,
      price: newPostData?.price,
      view_type: newPostData?.view_type,
      currency: newPostData?.currency,
      media_line: []
    }
    images.map((img) => {
      obj.media_line.push({ image: img.data_url?.split(',')[1] })
    })
    const res = await dispatch(createPost(obj)).then(async (res) => {
      await functionCall()
      setShowModal(false)
    });
    console.log("new shop post",res,{ newPostData, images })
  }

  const submitEdit = async () => {
    const obj = {
      name: shopName,
      image: shopImage[0]?.data_url?.split(',')[1]
    }
    // console.log("body" , isCreate)
    const res =  await dispatch(updateShop({ shopID: shopID, ...obj })).then(async () => {
      // setShopList([])
      await fetchShopDetails()
      setUpdateShowModal(false)
    });
  }
  return (
    <>
    {
      myShop && 
      <div className='p-3 bg-color mt-2'>
        <h4 className='text-center'>YC’s Shop ID Card</h4>
        <div className='d-flex gap-2 align-items-center'>
          <img src={shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].image : ""} width={50} height={50} style={{borderRadius: "50%", objectFit : 'cover'}}/>
          <TextCom color="black" size={20}>{shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].name : ""}</TextCom>
          <HiPencil size={24} onClick={() => CreateUpdateShop()} className="cursor-pointer" />
        </div>
        <div className='d-flex align-items-center justify-content-between my-3'>
          <TextCom color="black" size={18}>Shop Level: {shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].member_type_level_id?.name : ""}</TextCom>
          <Link to={`/app/shopRatings/${partnerID}/${shopID}`} className='d-flex align-items-center gap-2' style={{textDecoration : 'underline black'}}>
            <ImStarFull size={18} color='black'/>
            <TextCom color="black" size={18}>{shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].rate_count : ""}</TextCom>
          </Link>
        </div>
        <div className='d-flex align-items-center justify-content-between my-3'>
          <TextCom color="black" size={18}>Remaining Posts: {shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].remaining_post : ""}</TextCom>
          <TextCom color="black" size={18}>Total Posts: {shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].total_post : ""}</TextCom>
        </div>
      </div>
    }
      
      <div className="mt-4 d-flex justify-content-between align-items-center">
        <div>
        <p></p>
        {!myShop && <Link to={`/app/shopRatings/${partnerID}/${shopID}`} color={theme.textColor} className='fw-bold' size={22}>View Ratings{">"}{">"}</Link>}
        </div>
        <div className="d-flex align-items-center gap-3">
          {
            
            !myShop &&
          <>
          <div className="bg-color cursor-pointer">
            
          
            <ImStarEmpty size={24} onClick={() => setGiveReviewModal(true)} style={shopHeaderDetails.results && shopHeaderDetails.results.length > 0 ? shopHeaderDetails.results[0].is_rate === true ?{pointerEvents : "none", opacity : '0.5' } : {} : {}}/>
            
            
          </div>
          
          <div className="bg-color">
            <Link to={`/message/${groupMessageId}`}><AiFillMessage size={24} color='black' /></Link>
          </div>
          </>
          }
          {/* <div className="bg-color cursor-pointer" onClick={() => setShowModal((prev) => !prev)}>
            <FaArrowUp size={24} />
          </div> */}

          {
            myShop &&
            <>
            <div style={shopHeaderDetails.results && shopHeaderDetails.results.length > 0 && shopHeaderDetails.results[0].member_type_level_id.id !== null ? {opacity : "1"} : {opacity : "0.5"}} className="d-flex justify-content-center align-items-center gap-2 bg-color cursor-pointer" onClick={() => {
              if(shopHeaderDetails.results && shopHeaderDetails.results.length > 0 && shopHeaderDetails.results[0].member_type_level_id.id !== null){

                setShowModal(true)
              }
            }}>
              <FaPlus size={24} />
              {/* <TextCom >New Post</TextCom> */}
            </div>
            <div className="d-flex justify-content-center align-items-center gap-2 bg-color cursor-pointer" onClick={() => {
              navigate('/app/upgrade-member-plan', { state: { from: 'shop' } })}}>
                <TbHomePlus size={24} />
                <TextCom >Rent</TextCom>
            </div>
            
            </>
          }
        </div>
      </div>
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
            <TextCom className={'fw-bold'} size={22} color={theme.textColor}>Fill require field to create Post</TextCom>
            <div className="cursor-pointer">
              <RxCross2 size={20} onClick={() => setShowModal(false)} className="" style={{stroke:theme.textColor, strokeWidth:'3px'}}/>
            </div>

          </div>
          <div className="px-4 py-4">

            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom color={theme.textColor}>Post Caption :</TextCom>
              <div className="input-style">
                <input
                  type="text"
                  id="caption"
                  name="caption"
                  
                  onChange={(e) => setNewPostData({ ...newPostData, caption: e.target.value })}
                />
              </div>
            </div>
            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom color={theme.textColor}>Price :</TextCom>
              <div className="input-style">
                <input
                  type="text"
                  id="price"
                  name="price"
                  onChange={(e) => setNewPostData({ ...newPostData, price: e.target.value })}
                />
              </div>
            </div>

            <div className="flex-input d-flex justify-content-between mb-5 mt-3">
              <TextCom color={theme.textColor}>Shop Image : </TextCom>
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

      <PureModal
        replace={true}
        isOpen={updateShowModal}
        onClose={() => {
          setUpdateShowModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-between align-items-center headerOfmodal">
            <TextCom className={'fw-bold'} color={theme.textColor} size={22}>Fill require field to proceed</TextCom>
            <div className="cursor-pointer">
              <RxCross2 size={20} onClick={() => setUpdateShowModal(false)} className="" style={{stroke:theme.textColor, strokeWidth:'3px'}} />
            </div>

          </div>
          <div className="px-4 py-4">

            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom  color={theme.textColor}>Shop Name :</TextCom>
              <div className="input-style">
                <input
                  type="text"
                  id="shopname"
                  name="shopname"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                />
              </div>
            </div>
            <div className="flex-input d-flex justify-content-between mb-5 mt-3">
              <TextCom  color={theme.textColor}>Shop Image : </TextCom>
              <ImageUploading
                value={shopImage}
                onChange={onEditChange}
                maxNumber={1}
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
              value={shopImage}
              onChange={onEditChange}
              maxNumber={1}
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
                      imageList.map((image, index) => (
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
              <ButtonCom borderColor='black' disabled={shopName.length > 0 && shopImage.length > 0 ? false : true} className='px-4' onClick={() => submitEdit()}>Submit</ButtonCom>
              <ButtonCom borderColor='black' className='px-4' onClick={() => setUpdateShowModal(false)}>Reset</ButtonCom>
            </div>
          </div>
        </div>
      </PureModal>
      <PureModal
        replace={true}
        isOpen={giveReviewModal}
        onClose={() => {
          setGiveReviewModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-between align-items-start headerOfmodal">
          <TextCom className={'fw-bold'} color={theme.textColor} size={22}>Would you like to rate your experience with this shop?</TextCom>
            <div className="cursor-pointer">
              <RxCross2 size={20} onClick={() => setGiveReviewModal(false)} className="" style={{stroke:theme.textColor, strokeWidth:'3px'}} />
            </div>

          </div>
          <div className="px-4 py-4">
            <div className='d-flex align-items-center justify-content-center mb-3'>
            {[...Array(totalStars)].map((star, index) => {
              const currentRating = index + 1;

              return (
                <label key={index}>
                  <input
                    type="radio"
                    name="rating"
                    value={currentRating}
                    onChange={() => setRating(currentRating)}
                  />
                  <span
                    className="star"
                    style={{
                      color:
                        currentRating <= (hover || rating) ? "#ffc107" : "#e4e5e9"
                    }}
                    // onMouseEnter={() => setHover(currentRating)}
                    // onMouseLeave={() => setHover(null)}
                  >
                    &#9733;
                  </span>
                </label>
              );
            })}
            </div>

            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              
              <div className="input-style w-100">
                <input
                  type="text"
                  placeholder='Write a review (optional)'
                  id="review"
                  name="review"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                />
              </div>
            </div>
            

            <div className="d-flex justify-content-center align-items-center gap-3">
              <ButtonCom borderColor='black' disabled={shopName.length > 0 && shopImage.length > 0 ? false : true} className='px-4' onClick={() => Feedback()}>Submit</ButtonCom>
              <ButtonCom borderColor='black' className='px-4' onClick={() => setUpdateShowModal(false)}>Reset</ButtonCom>
            </div>
          </div>
        </div>
      </PureModal>
    </>
  )
}

export { ShopHeader }