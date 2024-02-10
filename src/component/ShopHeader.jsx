import React, { useEffect, useState } from 'react'
import PureModal from 'react-pure-modal';
import ImageUploading from 'react-images-uploading';
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { AiFillMessage } from "react-icons/ai";
import { TbHomePlus } from "react-icons/tb";
import { FaArrowUp } from "react-icons/fa";
import { RxCross2 } from 'react-icons/rx'
import { MdCancel } from 'react-icons/md'

import { ButtonCom } from './ButtonCom';
import { TextCom } from './TextCom'
import { useParams } from 'react-router-dom';
import { createPost, rateCheck, rateCreate, rateDelete } from '../store';
import { useDispatch } from 'react-redux';

const ShopHeader = ({ ownerName, myShop, functionCall }) => {
  const { shopID } = useParams()
  const dispatch = useDispatch()
  const [showModal, setShowModal] = useState(false)
  const [changeStar, setChangeStar] = useState(true)
  const [images, setImages] = useState([]);
  const [newPostData, setNewPostData] = useState({
    caption: "",
    price: "",
    view_type: "",
    currency: "ks",
  })
  useEffect(() => {
    const CallApi = async () => {
      const result = await dispatch(rateCheck(shopID))
      if (await result.payload.data.type === 'create') {
        setChangeStar(false)
      }
      console.log('result', result)
    }
    CallApi()
  }, [])
  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList);

    setImages(imageList);
  };
  const Feedback = async () => {
    console.log('first')
    const obj = {
      shop_id: shopID
    }
    let res;
    if (changeStar) {
      res = await dispatch(rateDelete(shopID));
    } else {
      res = await dispatch(rateCreate(obj));
    }
    setChangeStar((prev) => !prev)
    console.log('res', res)
    // setSwalProps({
    //   show: true,
    //   didClose: () => {
    //     setSwalProps({ ...swalProps, show: false })
    //   }
    // });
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
    console.log({ newPostData, images })
  }
  return (
    <>
      <div className="mt-4 d-flex justify-content-between align-items-center">
        <TextCom color={'#D4AF37'} className='fw-bold' size={22}>{ownerName ?? '-'}</TextCom>
        <div className="d-flex align-items-center gap-3">
          <div className="bg-color cursor-pointer" onClick={() => Feedback()}>
            {
              changeStar ?
                <ImStarFull size={24} />
                :
                <ImStarEmpty size={24} />
            }
          </div>
          <div className="bg-color">
            <AiFillMessage size={24} />
          </div>
          {/* <div className="bg-color cursor-pointer" onClick={() => setShowModal((prev) => !prev)}>
            <FaArrowUp size={24} />
          </div> */}

          {
            myShop &&
            <div className="d-flex justify-content-center align-items-center gap-2 bg-color cursor-pointer" onClick={() => setShowModal(true)}>
              <TbHomePlus size={24} />
              <TextCom >New Post</TextCom>
            </div>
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
            <TextCom className={'fw-bold'} size={22}>Fill require field to create Post</TextCom>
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
                  onChange={(e) => setNewPostData({ ...newPostData, caption: e.target.value })}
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
                  onChange={(e) => setNewPostData({ ...newPostData, price: e.target.value })}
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
    </>
  )
}

export { ShopHeader }