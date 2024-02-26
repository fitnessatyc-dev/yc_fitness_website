import { useLayoutEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import PureModal from 'react-pure-modal';
import { RxCross2 } from "react-icons/rx";
import { StyledSharePreview } from "../theme"
import { TextCom } from "./TextCom";
import ProfileImg from '../../assets/profileimg.svg'
import { useDispatch, useSelector } from 'react-redux';
import { createPost } from '../store';
import { sendCreatePost } from '../store/social/socialSlice';
const SharePreview = ({ modal, itemId, sendCreated, from, data, setModal }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.user_data);
  const [privacy, setPrivacy] = useState('public')
  const [text, setText] = useState('')
  console.log('data', data)


  const Submit = async () => {
    const obj = {
      caption: text,
      post_category: "home",
      view_type: privacy,
      share_post_id: itemId
    }
    const res = await dispatch(sendCreatePost(obj))
    sendCreated((prev) => !prev)
    setModal({
      from: "",
      data: [],
      show: false
    })
  }
  return (
    <StyledSharePreview>
      <PureModal
        replace={true}
        isOpen={modal}
        scrollable={true}
        onClose={() => {
          setModal({ show: false });
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-center align-items-center cross-sign" onClick={() => { setModal({ show: false }); return true }}>
            <RxCross2 size={25} />
          </div>
          <br />
          <div className='d-flex justify-content-start align-items-center gap-2'>
            <img src={ProfileImg} alt="" width={50} height={50} />
            <div className="d-flex justify-content-start align-items-start flex-column gap-1">
              <div className="d-flex justify-content-start align-items-center gap-1">
                <TextCom color={'#D4AF37'} size={20}>{userData.name}</TextCom>
                {/* <GiCutDiamond fill="#b9f2ff " /> */}
              </div>
              <div className="cursor-pointer flex-input d-flex justify-content-between margin-for-fill pb-2 custom-select">
                <select name="privacy" id="privacy"
                  onChange={(e) => setPrivacy(e.target.value)}
                >
                  <option value="public">
                    &#x1F310;
                    Public
                  </option>
                  <option value="friend">&#129485;Friend Only</option>
                  <option value="onlyme">	&#128274;Only Me</option>
                </select>
              </div>
            </div>
          </div>
          <div className="mt-3">
            <textarea placeholder="What's on your mind for this post to share?" className="text-area" onChange={(e) => setText(e.target.value)} />
          </div>
          {/* <div className="scrollable">
            <div className={`d-flex flex-column mt-3 custom-border`}>
              <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
                <div className='d-flex justify-content-start align-items-center gap-2'>
                  <img src={ProfileImg} alt="" width={50} height={50} />
                  <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                    <div className="d-flex justify-content-start align-items-center gap-1">
                      <TextCom color={'#D4AF37'} size={20}>Mg Thar</TextCom>
                      <GiCutDiamond fill="#b9f2ff " />
                    </div>
                    <TextCom color={'#D4AF37'} size={16}>24 Sep 2023, 2:31PM</TextCom>
                  </div>
                </div>
                <BsThreeDotsVertical fill='#D4AF37' size={25} />
              </div>
              <div>
                <div className='cursor-pointer'>
                  <Carousel
                    emulateTouch={false}
                    dynamicHeight={false}
                    showIndicators={false}
                    showThumbs={false}
                    infiniteLoop={true}
                  >
                    <div className='my-slide image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                      <img src="../../assets/paris.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                      <img src="../../assets/ycbanner.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                      <img src="../../assets/pushup.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                      <div className="d-flex justify-content-center align-items-center h-100">
                        <video src="../../assets/gymvideo.mp4" width={'100%'}></video>
                      </div>
                    </div>
                  </Carousel>
                </div>
              </div>
            </div>
          </div> */}
          <div className="mt-3 CheckBgColor d-flex justify-content-center align-items-center" onClick={() => Submit()}>
            <TextCom size={20}>Share</TextCom>
          </div>
        </div>

      </PureModal>
    </StyledSharePreview>
  )
}
export { SharePreview }