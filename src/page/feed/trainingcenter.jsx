import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'

import { BsFillArrowUpSquareFill } from 'react-icons/bs'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { AiOutlineArrowUp, AiFillPlayCircle } from 'react-icons/ai'

import { GetUser, bankInfoAPI, userLogin } from '../../store'
import { StyledTrainingCenter } from "../../theme"
import { TextCom } from "../../component"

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
    <StyledTrainingCenter>
      <div className="d-flex justify-content-between align-items-center mb-5">
        <TextCom color={'#D4AF37'} size={24}>YC Fitness</TextCom>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <TextCom color={'#D4AF37'}>Support</TextCom>
          <div className="circle-div d-flex justify-content-center align-items-center">
            <TfiHeadphoneAlt />
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div className="d-flex justify-content-center align-items-center gap-2">
          <Link to={'/app/become-a-trainer'} className='d-flex justify-content-center align-items-center gap-3'>
          <div className="muscle">
            <img src={Muscle} alt="" className='img-fluid' />
          </div>
          <TextCom color={'#D4AF37'}>Become a Trainer</TextCom>
          </Link>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <div className="muscle">
            <AiOutlineArrowUp size={30} />
          </div>
          <TextCom color={'#D4AF37'}>Upgrade Member Plan</TextCom>
        </div>
      </div>

      <div>
        <TextCom color={'#D4AF37'} size={24} className='mb-4'>Hire a Trainer</TextCom>
        <div className="hire-a-trainer mb-4">
        <div className="hire-a-trainer-card">
          <img src={GymvideoImg} className='img-fluid' width={70} height={70} alt="" />
          <TextCom color={'#D4AF37'}>Tin Mg</TextCom>
        </div>
        <div className="hire-a-trainer-card">
          <img src={GymvideoImg} className='img-fluid' width={70} height={70} alt="" />
          <TextCom color={'#D4AF37'}>Tin Mg</TextCom>
        </div>
        </div>
      </div>

      <TextCom color={'#D4AF37'} className='mb-3'>Free videos</TextCom>

      <section className="container">
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mb-4">
            <div className="workout-video">
              <img src={GymvideoImg} alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4'>
                <TextCom>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={35} />
              </div>
            </div>
          </div>
        </div>




      </section>





    </StyledTrainingCenter>
  )
}
export { TrainingCenter }