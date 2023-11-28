import { useParams } from "react-router-dom"
import { IoIosSend } from "react-icons/io";
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
// import { Carousel } from 'react-carousel-minimal';
import { Link, useNavigate } from "react-router-dom"
import { CiHeart } from "react-icons/ci";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FiMessageCircle } from "react-icons/fi";
import { GiCutDiamond } from 'react-icons/gi'
import { RiShareForwardLine } from "react-icons/ri";
import { FaRegEye } from "react-icons/fa";
import { StyledPost, StyledPostDetail } from "../../theme"
import { TextCom } from "../../component";
import ProfileImg from '../../../assets/profileimg.svg'
import Motorcycle from '../../../assets/motorcycle.svg'
import paris from '../../../assets/paris.jpeg'
import ycbanner from '../../../assets/ycbanner.jpeg'
import GymVideo from '../../../assets/gymvideo.mp4'

const PostDetail = () => {
  const params = useParams()
  console.log('par', params)
  return (
    <StyledPostDetail>
      <div className="post-detail">
        <div className="post">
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
          {/* <div className="d-flex">
          <div className="image-container">
            <img src={Motorcycle} />
          </div>
          <div className="image-container">

            <img src={paris} />
          </div>
          <div className="image-container">

            <img src={Motorcycle} />
          </div>
          <div className="image-container">

            <img src={ycbanner} />
          </div>
        </div> */}
          {/* <Carousel
            data={data}
            time={false}
            width="850px"
            height="500px"
            // captionStyle={captionStyle}
            radius="10px"
            slideNumber={true}
            // slideNumberStyle={slideNumberStyle}
            captionPosition="bottom"
            automatic={false}
            dots={true}
            pauseIconColor="white"
            pauseIconSize="40px"
            slideBackgroundColor="black"
            slideImageFit="contain"
            thumbnails={false}
            thumbnailWidth="100px"
            style={{
              textAlign: "center",
              maxWidth: "850px",
              maxHeight: "500px",
              margin: "40px auto",
            }}
          /> */}
          <Carousel
            emulateTouch={false}
            dynamicHeight={false}
            showIndicators={false}
            showThumbs={false}
            infiniteLoop={true}
          // renderItem={customeRenderItem}
          >
            <div className='my-slide image-container' style={{ height: '600px' }}>
              <img src="../../assets/paris.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <div className='image-container' style={{ height: '600px' }}>
              <img src="../../assets/ycbanner.jpeg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              {/* <p className="legend">Legend 2</p> */}
            </div>
            <div className='image-container' style={{ height: '600px' }}>
              <img src="../../assets/motorcycle.svg" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              {/* <p className="legend">Legend 3</p> */}
            </div>
          </Carousel>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className='d-flex justify-content-start align-items-center gap-3'>
              <div className="d-flex justify-content-start align-items-center gap-1">

                <CiHeart fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>988</TextCom>
              </div>
              <Link to={`/post/post-detail/${1}`} className="d-flex justify-content-start align-items-center gap-1 c-unset">
                <FiMessageCircle fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>188</TextCom>
              </Link>
              <div className="d-flex justify-content-start align-items-center gap-1">
                <RiShareForwardLine fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>2</TextCom>
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-start align-items-center gap-1">
                <FaRegEye fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>8</TextCom>
              </div>
            </div>
          </div>
        </div>
        <div className="add-comment">
          <div className="d-flex justify-content-between align-items-center gap-2">
            <textarea placeholder="Add a comment..." className="text-area"></textarea>
            <IoIosSend fill="#6b6a68" size={30} />
          </div>

          <div className="comment-section d-flex justify-content-start align-items-start gap-3 mt-4">
            <img src={ProfileImg} alt="" width={50} height={50} />
            <div className="comment-all">
              <div className="specfic-comment">
                <div className="comment-sector">
                  <TextCom color='#D4AF37' size={18} className={'fw-bold'}>Someone</TextCom>
                  <TextCom color='#D4AF37' size={16} className={'mx-3'}>Your Pic is Perfect! </TextCom>
                </div>
                <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                  <div className="d-flex justify-content-start align-items-center gap-1">

                    <CiHeart fill='#D4AF37' size={25} />
                    <TextCom color={'#D4AF37'}>988</TextCom>
                  </div>
                  <div className="d-flex justify-content-start align-items-center gap-1 c-unset">
                    <FiMessageCircle fill='#D4AF37' size={25} />
                    <TextCom color={'#D4AF37'}>188</TextCom>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </StyledPostDetail>
  )
}
export { PostDetail }