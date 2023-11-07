import { useEffect ,useState} from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { BsFillArrowUpSquareFill } from 'react-icons/bs'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { AiOutlineArrowUp, AiFillPlayCircle } from 'react-icons/ai'

import { GetUser, bankInfoAPI, userLogin } from '../../store'
import { StyledTrainingCenter } from "../../theme"
import { CheckMediaWidth, PageHeader, TextCom } from "../../component"

import Muscle from '../../../assets/muscle.svg'
import GymvideoImg from '../../../assets/gymvideo.svg'
import ProfileImg from '../../../assets/profileimg.svg'

const TrainingCenter = () => {
const dispatch = useDispatch()
const selector = useSelector((state)=> state.auth)

useEffect(()=>{
  console.log('selector :>> ', selector);
  if(selector.userOtp_data){
    console.log('object :>> ', dispatch(GetUser(selector.userOtp_data.data.user.id)));
  }
  console.log('bankInfo',dispatch(bankInfoAPI()))
},[])



  return (
    <StyledTrainingCenter className='container-fluid'>
      <PageHeader/>

      <div className="container-fluid d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex justify-content-center align-items-center gap-2">
          <Link to={'/app/become-a-trainer'} className='d-flex justify-content-center align-items-center gap-3'>
          <div className="muscle">
            <img src={Muscle} alt="" className='img-fluid' />
          </div>
          <TextCom color={'#D4AF37'}>Become a Trainer</TextCom>
          </Link>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <Link to={'/app/upgrade-member-plan'} className='d-flex justify-content-center align-items-center gap-3'>
          <div className="muscle">
            <AiOutlineArrowUp size={30} fill='black'/>
          </div>
          <TextCom color={'#D4AF37'}>Upgrade Member Plan</TextCom>
        </Link>
        </div>
      </div>

      <div className='container-fluid'>
        <TextCom color={'#D4AF37'} size={24} className='mb-4'>Hire a Trainer</TextCom>
        <div className="hire-a-trainer mb-4">
        <div className="hire-a-trainer-card">
          <img src={GymvideoImg}  width={100} height={100} className='img-fluid' alt="" />
          <TextCom color={'#D4AF37'} align={'center'} size={18}>Tin Mg</TextCom>
        </div>
        <div className="hire-a-trainer-card">
          <img src={GymvideoImg} width={100} height={100} className='img-fluid' alt="" />
          <TextCom color={'#D4AF37'} align={'center'} size={18}>Tin Mg</TextCom>
        </div>
        </div>
      </div>


      <section className="container">
      <TextCom color={'#D4AF37'} className='mb-3'>Free videos</TextCom>
        <div className="row">
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>

          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} />
              </div>
            </div>
          </div>
        </div>




      </section>





    </StyledTrainingCenter>
  )
}
export { TrainingCenter }