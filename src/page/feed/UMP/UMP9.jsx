import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"
import PureModal from 'react-pure-modal';
import ImageUploading from 'react-images-uploading';
import 'react-pure-modal/dist/react-pure-modal.min.css';
import { StyledUMP2 } from "../../../theme"
import { MdCancel } from 'react-icons/md'
import { RxCross2 } from 'react-icons/rx'
import { TextCom, PageHeader, ButtonCom, UMPTab, UmpNofillTab, MakeActive, CheckMediaWidth } from "../../../component"
import EWallet from '../../../../assets/e-wallet.svg'
import BankAccount from '../../../../assets/bank-account.svg'
import { useDispatch, useSelector } from "react-redux"
import { BankInformationList, PostMemberPlan, memberPaymentCreate } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components";

const UMP9 = () => {
  const { trainerRequestUpdate_data, PostMemberPlan_data } = useSelector((state) => state.memberPlan)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  const [modal, setModal] = useState(false);
  const [images, setImages] = useState([]);
  const [BankInfo, setBankInfo] = useState([])
  const [choseBankInfo, setChoseBankInfo] = useState();
  const [formData, setFormData] = useState({
    client_account_number: "",
    client_account_holder: "",
    client_phone: "",
    amount: ""
  })
  const [modalInfo, setModalInfo] = useState()
  const [apiCalling, setapiCalling] = useState(false)
  const theme = useTheme()

  useEffect(() => {
    const CallApi = async () => {
      const result = await Promise.all([
        dispatch(BankInformationList())
      ])
      setBankInfo(result[0].payload)
      return
    }
    CallApi()
  }, [])
  const ControlValue = (name, value) => {
    setFormData({ ...formData, [name]: value.length > 0 ? value : null })
  }
  // console.log('location', location)
  const maxNumber = 2;
  // console.log('memberPlanClientUpdate_data', memberPlanClientUpdate_data)
  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    // console.log(imageList, addUpdateIndex);
    // clo
    setImages([imageList[addUpdateIndex]]);
  };
  const CheckImageWidth = () => {
    return CheckMediaWidth() ? '40' : '70'
  }
  const finalSubmit = async () => {
    setapiCalling(true)
    console.log('choseBankInfo', choseBankInfo)
    let obj = {
      bank_id: choseBankInfo.id,
      bank_name: choseBankInfo.name,
      client_account_number: formData.client_account_number,
      client_account_holder: formData.client_account_holder,
      client_phone: formData.client_phone,
      request_type: 'plan',
      member_plan_id: PostMemberPlan_data.member_plan_id,
      amount: formData.amount,
      photo: images[0]?.data_url?.split(',')[1]
    }
    if (location?.state?.from === "becomeTrainer") {
      obj.trainer_request_id = trainerRequestUpdate_data.data.id
    }
    const result = await Promise.all([
      dispatch(memberPaymentCreate(obj))
    ])
    setapiCalling(false)
    if (result[0].payload.isFullFilled) {
      Swal.fire({
        title: "Successfully Sent to our admin",
        text: "Thanks for upgrading plan",
        icon: "success",
        showCancelButton: false,
        confirmButtonColor: "#3085d6",
        // cancelButtonColor: "#d33",
        confirmButtonText: "Ok"
      }).then((result) => {
        if (result.isConfirmed) {
          navigate('/app')
        }
      });
    } else {
      Swal.fire({
        title: "Request Fail",
        text: "Please kindly contact our administrator",
        icon: "error"
      });
    }
    console.log('result', result)
  }
  return (
    <StyledUMP2 className={`${apiCalling && 'opacity-7 pointer-none'}`}>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="physical ump9">
        <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Confirm Transaction Via</TextCom>
        <div className="d-flex flex-column justify-content-start align-items-left gap-4">
          <div>
            <div className="container-fluid d-flex justify-content-start align-items-center gap-3 mb-4">
              <img src={EWallet} width={25} height={25} alt="" />
              <TextCom color={theme.textColor}>E-wallet (recommended)</TextCom>
            </div>
            <div className="container-fluid">
              <div className="row">
                {
                  BankInfo.map((item, idx) => {
                    if (item.payment_type === 'ewallet') {
                      return (
                        <div className="col-md-2" key={idx} onClick={() => [setModal(true), setModalInfo(item), setChoseBankInfo(item)]}>
                          <UmpNofillTab text={item.name} image={item.image} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} style={{ aspectRatio: "5/4", objectFit: 'container' }} />
                        </div>
                      )
                    }
                  })
                }


              </div>
            </div>
          </div>
          <div>
            <div className="container-fluid d-flex justify-content-start align-items-center gap-3 mb-4">
              <img src={BankAccount} width={25} height={25} alt="" />
              <TextCom color={theme.textColor}>Bank Account</TextCom>
            </div>
            <div className="container-fluid">
              <div className="row">
                {
                  BankInfo.map((item, idx) => {
                    if (item.payment_type !== 'ewallet') {
                      return (
                        <div className="col-md-2" key={idx} onClick={() => [setModal(true), setModalInfo(item), setChoseBankInfo(item)]}>
                          <UmpNofillTab text={item.name} image={item.image} imgwidth={CheckImageWidth()} imgheight={CheckImageWidth()} />
                        </div>
                      )
                    }
                  })
                }
              </div>
            </div>
          </div>
        </div>
      </div>

      <PureModal
        replace={true}
        isOpen={modal}
        width={500}
        scrollable
        onClose={() => {
          setModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-between align-items-center headerOfmodal">
            <TextCom>Send Payment Details</TextCom>
            <div className="cursor-pointer">
              <RxCross2 size={20} onClick={() => setModal(false)} className="" />
            </div>

          </div>
          <div className="px-4 py-4">
            <div className="d-flex justify-content-center align-items-center mb-3">
              <img src={modalInfo?.image_url || ''} width={50} height={50} className="img-fluid" />
            </div>
            <div className="d-flex mb-3 justify-content-between align-items-center">
              <TextCom>Plan Name:</TextCom>
              <TextCom>{PostMemberPlan_data?.planName} ({PostMemberPlan_data?.duration})</TextCom>
            </div>
            <div className="d-flex mb-3 justify-content-between align-items-center">
              <TextCom>Cost :</TextCom>
              <TextCom>{PostMemberPlan_data?.cost} MMK</TextCom>
            </div>
            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom>Account Number :</TextCom>
              <div className="input-style border-custom-dark">
                <input
                  type="text"
                  id="yoe"
                  name="yoe"
                  onChange={(e) => ControlValue("client_account_number", e.target.value)}
                />
              </div>
            </div>
            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom>Account Holder Name:</TextCom>
              <div className="input-style border-custom-dark">
                <input
                  type="text"
                  id="yoe"
                  name="yoe"
                  onChange={(e) => ControlValue("client_account_holder", e.target.value)}

                />
              </div>
            </div>
            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom>Contact Number :</TextCom>
              <div className="input-style border-custom-dark">
                <input
                  type="text"
                  id="yoe"
                  name="yoe"
                  onChange={(e) => ControlValue("client_phone", e.target.value)}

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
                  onChange={(e) => ControlValue("amount", e.target.value)}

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
            <div className="last-border">
              <div className="d-flex mb-3 justify-content-between align-items-center">
                <TextCom>Our Account Number:</TextCom>
                <TextCom>{modalInfo?.account_number}</TextCom>
              </div>
              <div className="d-flex mb-3 justify-content-between align-items-center">
                <TextCom>Our Account Name :</TextCom>
                <TextCom>{modalInfo?.account_holder}</TextCom>
              </div>
              <div className="d-flex mb-3 justify-content-between align-items-center">
                <TextCom>Our Contact Number :</TextCom>
                <TextCom>{modalInfo?.phone}</TextCom>
              </div>
            </div>

            <div className="d-flex justify-content-center align-items-center gap-3">
              <ButtonCom borderColor='black' className='px-4' onClick={() => finalSubmit()}>Submit</ButtonCom>
              <ButtonCom borderColor='black' className='px-4' onClick={() => setModal(false)}>Reset</ButtonCom>
            </div>
          </div>
        </div>

      </PureModal>
    </StyledUMP2>
  )
}
export { UMP9 }