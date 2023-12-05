import { useLayoutEffect, useState } from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import PureModal from 'react-pure-modal';
import { RxCross2 } from "react-icons/rx";
import { StyledSharePreview } from "../theme"
import { TextCom } from "./TextCom";
import { Post } from './Post';
import { CheckMediaWidth } from './CheckMediaWidth';
import ProfileImg from '../../assets/profileimg.svg'
import { GiCutDiamond } from 'react-icons/gi'
import { BsThreeDotsVertical } from "react-icons/bs";

const SharePreview = () => {
  const [modal, setModal] = useState(true)
  return (
    <StyledSharePreview>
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
          <div className={`d-flex flex-column`}>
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
            </div>
          </div>
        </div>

      </PureModal>
    </StyledSharePreview>
  )
}
export { SharePreview }