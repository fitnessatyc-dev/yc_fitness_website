import { useNavigate } from "react-router-dom";
import { StyledShopDetail } from "../../theme"
import { useState, useLayoutEffect } from "react";
import SweetAlert2 from "react-sweetalert2";
import ImageUploading from 'react-images-uploading';
import PureModal from 'react-pure-modal';
import { FaArrowUp } from "react-icons/fa";
import { TbHomePlus } from "react-icons/tb";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import{RxCross2} from 'react-icons/rx'
import { MdCancel } from 'react-icons/md'
import { AiFillMessage } from "react-icons/ai";
import AungAung from '../../../assets/aungaung.svg'
import Shoes from '../../../assets/erkeshoes.svg'
import { TextCom, CheckMediaWidth, ButtonCom, RightSideChatActivity } from "../../component"


const ShopDetail = () => {
  const navigate = useNavigate()
  const [changeStar, setChangeStar] = useState(false)
  const [swalProps, setSwalProps] = useState({});
  const [showModal,setShowModal] = useState(false)
  const [images, setImages] = useState([]);

  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList, addUpdateIndex);
    setImages(imageList);
  };

  const AddfullStar = (value)=>{
    const star = document.querySelectorAll('.star')
    console.log(star)
    for(let i = 0;star.length;i++){
      if(i<=value){
        star[i].setAttribute(`style`,`
          fill: #D4AF37 !important;
        `)
      }else{
        star[i].setAttribute(`style`,`
          fill: gray !important;
        `)
      }
    }
  } 
  const Feedback = ()=>{
    setSwalProps({
      show: true,
      didClose:()=>{
        setSwalProps({...swalProps,show:false})
      }
  }); 
  }

  return (
    <StyledShopDetail>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shopdetail">
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={'#D4AF37'} size={24}>Shop</TextCom>
              </div>

              <div className="mt-4 d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'} className='fw-bold' size={22}>U Mya ans Sons' Shop</TextCom>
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
                  <div className="bg-color cursor-pointer" onClick={()=>setShowModal((prev)=>!prev)}>
                    <FaArrowUp size={24} />
                  </div>
                  <div className="d-flex justify-content-center align-items-center gap-2 bg-color">
                    <TbHomePlus size={24} />
                    <TextCom >Rent</TextCom>
                  </div>
                </div>
              </div>

              <div className="items-list mt-4">
                <div className="container-fluid">
                  <div className="row">
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100 cursor-pointer' onClick={() => navigate('/app/shop/1/shop-item-detail/1')}>View all</TextCom>
                        </div>
                      </div>

                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100'>View all</TextCom>
                        </div>
                      </div>

                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100'>View all</TextCom>
                        </div>
                      </div>

                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100'>View all</TextCom>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
        <SweetAlert2 {...swalProps}>
          <h5>
          How was your experience getting help with this shop?
          </h5>
        <div>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(0)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(1)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(2)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(3)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(4)}/>
        </div>
            </SweetAlert2>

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
            <TextCom className={'fw-bold'} size={22}>Fill require field to proceed</TextCom>
            <div className="cursor-pointer">
            <RxCross2 size={20}  onClick={()=>setShowModal(false)} className=""/>
            </div>
            
          </div>
          <div className="px-4 py-4">
            
          <div className="flex-input d-flex justify-content-between align-items-center mb-3">
            <TextCom>Shop Name :</TextCom>
            <div className="input-style border-custom-dark">
              <input
                type="text"
                id="yoe"
                name="yoe"
              />
            </div>
          </div>
          <div className="flex-input d-flex justify-content-between mb-5 mt-3">
                  <TextCom>Shop Image : </TextCom>
                  <ImageUploading
                    multiple
                    value={images}
                    onChange={onChange}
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
                  value={images}
                  onChange={onChange}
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
                            <section className='col-md-2 mb-3 img-style'>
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
            <ButtonCom borderColor='black' className='px-4' onClick={()=> navigate('/app/upgrade-member-plan',{state:{from:'shop'}})}>Submit</ButtonCom>
            <ButtonCom borderColor='black' className='px-4' onClick={()=>setModal(false)}>Reset</ButtonCom>
          </div>
          </div>
        </div>
      </PureModal>
    </StyledShopDetail>
  )
}
export { ShopDetail }