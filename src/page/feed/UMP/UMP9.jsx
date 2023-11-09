import { useState,useEffect } from "react";
import { Link } from "react-router-dom"
import PureModal from 'react-pure-modal';
import ImageUploading from 'react-images-uploading';
import 'react-pure-modal/dist/react-pure-modal.min.css';
import { StyledUMP2 } from "../../../theme"
import { MdCancel } from 'react-icons/md'
import{RxCross2} from 'react-icons/rx'
import { TextCom, PageHeader, ButtonCom, UMPTab, UmpNofillTab, MakeActive, CheckMediaWidth } from "../../../component"
import EWallet from '../../../../assets/e-wallet.svg'
import BankAccount from '../../../../assets/bank-account.svg'
import Kbzpay from '../../../../assets/kbzpay.svg'
import CBpay from '../../../../assets/cbpay.svg'
import Wavepay from '../../../../assets/wavepay.svg'
import Ayapay from '../../../../assets/ayapay.svg'
import Kbzbank from '../../../../assets/kbzbank.svg'
import Ayabank from '../../../../assets/ayabank.svg'


const UMP9 = () => {
  const [modal, setModal] = useState(false);
  const [images, setImages] = useState([]);
  const [matches, setMatches] = useState(false);
  useEffect(()=>{
    const query = `(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px)`;
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
        setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    window.addEventListener('resize', listener);
    return () => window.removeEventListener('resize', listener);
  },[])

  const maxNumber = 10;

  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList, addUpdateIndex);
    setImages(imageList);
  };
  const CheckImageWidth=()=>{
    return matches ? '40':'70'
  }
  return (
    <StyledUMP2>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="physical ump9">
        <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Confirm Transaction Via</TextCom>
        <div className="d-flex flex-column justify-content-start align-items-left gap-4">
          <div>
            <div className="container-fluid d-flex justify-content-start align-items-center gap-3 mb-4">
              <img src={EWallet} width={25} height={25} alt="" />
              <TextCom color={'#D4AF37'}>E-wallet (recommended)</TextCom>
            </div>
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-2"  onClick={() => setModal(true)}>
                  <UmpNofillTab text={'KBZ pay'} image={Kbzpay} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />
                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={`CB pay`} image={CBpay} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />
                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'Wave pay'} image={Wavepay} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />
                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'AYA pay'} image={Ayapay} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="container-fluid d-flex justify-content-start align-items-center gap-3 mb-4">
              <img src={BankAccount} width={25} height={25} alt="" />
              <TextCom color={'#D4AF37'}>Bank Account</TextCom>
            </div>
            <div className="container-fluid">
              <div className="row">
                <div className="col-md-2">
                  <UmpNofillTab text={'KBZ Bank'} image={Kbzbank} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />

                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'CB Bank'} image={CBpay} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />

                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'AYA Bank'} image={Ayabank} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="d-flex justify-content-center align-items-center gap-4">
    <ButtonCom className='px-5 py-2'>Previous</ButtonCom>
    <Link to={'/app/ump-9'}>
    <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
    </Link>
    </div> */}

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
          <div className="d-flex justify-content-between align-items-center headerOfmodal">
            <TextCom>Send Payment Details</TextCom>
            <div className="cursor-pointer">
            <RxCross2 size={20}  onClick={()=>setModal(false)} className=""/>
            </div>
            
          </div>
          <div className="px-4 py-4">
            <div className="d-flex justify-content-center align-items-center mb-3">
              <img src={Kbzpay} width={50} height={50} className="img-fluid"/>
            </div>
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <TextCom>Plan Name:</TextCom>
            <TextCom>Diamond (1 month)</TextCom>
          </div>
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <TextCom>Cost :</TextCom>
            <TextCom>40000 MMK</TextCom>
          </div>
          <div className="flex-input d-flex justify-content-between align-items-center mb-3">
            <TextCom>Kpay Phone Number :</TextCom>
            <div className="input-style border-custom-dark">
              <input
                type="text"
                id="yoe"
                name="yoe"
              />
            </div>
          </div>
          <div className="flex-input d-flex justify-content-between align-items-center mb-3">
            <TextCom>Kpay Name :</TextCom>
            <div className="input-style border-custom-dark">
              <input
                type="text"
                id="yoe"
                name="yoe"
              />
            </div>
          </div>
          <div className="flex-input d-flex justify-content-between align-items-center mb-3">
            <TextCom>Amount :</TextCom>
            <div className="input-style border-custom-dark">
              <input
                type="text"
                id="yoe"
                name="yoe"
              />
            </div>
          </div>
          <div className="flex-input">
                  <TextCom>Transaction Screen Shot:</TextCom>

                  <ImageUploading
                    multiple
                    value={images}
                    onChange={onChange}
                    maxNumber={maxNumber}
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
                          Choose Images
                        </ButtonCom>
                      </div>
                    )}
                  </ImageUploading>
                </div>
                <ImageUploading
                  multiple
                  value={images}
                  onChange={onChange}
                  maxNumber={maxNumber}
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
                            <section className='col-md-3 mb-3 img-style'>
                              <div key={index} className="image-item">
                                <img src={image['data_url']} alt="" className="img-fluid" />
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
          <div className="last-border">
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <TextCom>Kpay Phone Number:</TextCom>
            <TextCom>09123456789</TextCom>
          </div>
          <div className="d-flex mb-3 justify-content-between align-items-center">
            <TextCom>Kpay Name :</TextCom>
            <TextCom>YC Fitness</TextCom>
          </div>
          </div>

          <div className="d-flex justify-content-center align-items-center gap-3">
            <ButtonCom borderColor='black' className='px-4'>Submit</ButtonCom>
            <ButtonCom borderColor='black' className='px-4' onClick={()=>setModal(false)}>Reset</ButtonCom>
          </div>
          </div>
        </div>

      </PureModal>
    </StyledUMP2>
  )
}
export { UMP9 }