
import { useLayoutEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
// import { Carousel } from 'react-carousel-minimal';
import { Link, useNavigate } from "react-router-dom"
import { CiHeart } from "react-icons/ci";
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
import GymVideo from '../../assets/gymvideo.mp4'
import { CheckMediaWidth } from './CheckMediaWidth';
import { PostFuncModal } from './PostFuncModal';
import { SharePreview } from './SharePreview';

const ReactPeople = [
  { name: 'Jonh React', img: '../../assets/profileimg.svg' },
  { name: 'Jonh React 2', img: '../../assets/profileimg.svg' },
  { name: 'Jonh React 3', img: '../../assets/profileimg.svg' },
  { name: 'Jonh React 4', img: '../../assets/profileimg.svg' },
  { name: 'Jonh React 5', img: '../../assets/profileimg.svg' },
  { name: 'Jonh React 5', img: '../../assets/profileimg.svg' },
]
const SharedPeople = [
  { name: 'Jonh Share', img: '../../assets/profileimg.svg' }
]
const ViewedPeople = [
  { name: 'Jonh View', img: '../../assets/profileimg.svg' }
]

const PostAction = () => {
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
  return (
    <div className="d-flex justify-content-between align-items-center mt-3">
      <div className='d-flex justify-content-start align-items-center gap-3'>

        <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1">
          <CiHeart fill='#D4AF37' size={25} />
          <TextCom color={'#D4AF37'} onClick={() => setModalData({ from: 'reacted', data: ReactPeople, show: true })}>988</TextCom>
        </div>

        <Link to={`/post/post-detail/${1}`} className="cursor-pointer d-flex justify-content-start align-items-center gap-1 c-unset">
          <FiMessageCircle fill='#D4AF37' size={25} />
          <TextCom color={'#D4AF37'}>188</TextCom>
        </Link>
        <div className="cursor-pointer d-flex justify-content-start align-items-center gap-1">
          <RiShareForwardLine fill='#D4AF37' size={25} onClick={() => setShareData({ from: 'sharePost', data: SharedPeople, show: true })} />
          <TextCom color={'#D4AF37'} onClick={() => setModalData({ from: 'shared', data: SharedPeople, show: true })}>2</TextCom>
        </div>
      </div>
      <div className="cursor-pointer d-flex justify-content-end align-items-center gap-1 w-100">
        <FaRegEye fill='#D4AF37' size={25} />
        <TextCom color={'#D4AF37'} onClick={() => setModalData({ from: 'viewed', data: ViewedPeople, show: true })}>8</TextCom>
      </div>
      <PostFuncModal from={modalData.from} data={modalData.data} modal={modalData.show} setModal={setModalData} />
      <SharePreview from={shareData.from} data={shareData.data} modal={shareData.show} setModal={setShareData} />


    </div>
  )
}

const Post = ({ sharepost = false }) => {
  const [modal, setModal] = useState(false);
  return (
    <StyledPost>
      <div className="post">
        {
          sharepost &&
          <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
            <div className='d-flex justify-content-start align-items-center gap-2'>
              <img src={ProfileImg} alt="" width={50} height={50} />
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <TextCom color={'#D4AF37'} size={20}>Mg Mya</TextCom>
                  <GiCutDiamond fill="#b9f2ff " />
                </div>
                <TextCom color={'#D4AF37'} size={16}>24 Sep 2023, 2:31PM</TextCom>
              </div>
            </div>
            <BsThreeDotsVertical fill='#D4AF37' size={25} />
          </div>
        }
        {
          sharepost &&
          <div className='mt-5 mx-3'>
            <TextCom color={'#D4AF37'} size={20}>This View Is really Nice</TextCom>

          </div>
        }
        <div className={`d-flex flex-column ${sharepost && 'post mt-3'}`}>
          <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
            <div className='d-flex justify-content-start align-items-center gap-2'>
              <img src={ProfileImg} alt="" width={50} height={50} />
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <TextCom color={'#D4AF37'} size={20}>Mg Mya</TextCom>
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
                onClickItem={() => setModal(true)}
              // renderItem={customeRenderItem}
              >
                <div className='my-slide image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../assets/paris.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  {/* <p className="legend">Legend 1</p> */}
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../assets/ycbanner.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  {/* <p className="legend">Legend 2</p> */}
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <img src="../../assets/pushup.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  {/* <p className="legend">Legend 3</p> */}
                </div>
                <div className='image-container' style={{ height: `${CheckMediaWidth() ? '300px' : '650px'}` }}>
                  <div className="d-flex justify-content-center align-items-center h-100">
                    <video src="../../assets/gymvideo.mp4" width={'100%'}></video>
                  </div>
                </div>
              </Carousel>
            </div>
            {
              !sharepost &&
              <PostAction />
            }
          </div>
        </div>
        {
          sharepost &&
          <PostAction />

        }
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
              <div onClick={() => { setModal(false); return true }}>
                <div className='my-slide image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center', zIndex: '30' }}>
                  <img src="../../assets/paris.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
                  {/* <p className="legend">Legend 1</p> */}
                </div>
              </div>
              <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <img src="../../assets/ycbanner.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
                {/* <p className="legend">Legend 2</p> */}
              </div>
              <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <img src="../../assets/pushup.jpeg" style={{ width: 'auto', maxHeight: '100vh', objectFit: 'contain' }} />
                {/* <p className="legend">Legend 3</p> */}
              </div>

              <div className='image-container' style={{ height: '100vh', objectFit: 'contain', objectPosition: 'center' }}>
                <div className="d-flex justify-content-center align-items-center h-100">
                  <video src="../../assets/gymvideo.mp4" controls width={'90%'}></video>
                </div>
                <div className="custom-absolute" onClick={() => { setModal(false); return true }} />
              </div>
            </Carousel>
          </div>
        </div>
      </PureModal>

    </StyledPost>
  )
}

export { Post }