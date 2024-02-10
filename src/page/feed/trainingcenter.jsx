import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { BiRightArrowAlt } from "react-icons/bi";

import { BsFillArrowUpSquareFill } from 'react-icons/bs'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { AiOutlineArrowUp, AiFillPlayCircle } from 'react-icons/ai'
import { LuGlassWater } from 'react-icons/lu'
import { GetUser, bankInfoAPI, userLogin } from '../../store'
import { StyledTrainingCenter } from "../../theme"
import { CheckMediaWidth, PageHeader, TextCom } from "../../component"

import Muscle from '../../../assets/muscle.svg'
import GymvideoImg from '../../../assets/gymvideo.svg'
import ProfileImg from '../../../assets/profileimg.svg'
import Training from '../../../assets/training.svg'
import TrainerProfile from '../../../assets/trainerprofile.svg'
import ChangeMemberPlan from '../../../assets/changememberplan.svg'
import AddWater from '../../../assets/addwater.svg'
import AddFood from '../../../assets/addfood.svg'
import Workout from '../../../assets/workout.svg'

const TrainingCenter = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const selector = useSelector((state) => state.auth)

  useEffect(() => {
    let aldyfetch = false;
    if (selector.userOtp_data) {
      // console.log('object :>> ', dispatch(GetUser(selector.userOtp_data.data.user.id)));
    }
    async function callBankInfo() {
      await dispatch(bankInfoAPI());
    }
    if (!aldyfetch) {
      callBankInfo()
    }

    return () => {
      aldyfetch = true;
    }
    // console.log('bankInfo', )
  }, [])



  return (
    <StyledTrainingCenter className='container-fluid'>
      <PageHeader />

      <div className="container-fluid d-flex justify-content-between align-items-center mb-4">
        <div className="cursor-pointer d-flex justify-content-center align-items-center gap-2 pe-auto">
          <div className='d-flex justify-content-center align-items-center gap-3' onClick={() => navigate('/app/upgrade-member-plan', { state: { from: 'upgrade' } })}>
            <div className="muscle">
              <img src={Muscle} alt="" className='img-fluid' />
            </div>
            <TextCom color={'#D4AF37'}>Become a Trainer</TextCom>
          </div>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <Link to={'/app/upgrade-member-plan'} className='d-flex justify-content-center align-items-center gap-3'>
            <div className="muscle">
              <AiOutlineArrowUp size={30} fill='black' />
            </div>
            <TextCom color={'#D4AF37'}>Upgrade Member Plan</TextCom>
          </Link>
        </div>
      </div>

      <div className='container-fluid'>
        <div className="d-flex justify-content-between align-items-center">
          <TextCom color={'#D4AF37'} size={24} className='mb-4'>Hire a Trainer</TextCom>
          <BiRightArrowAlt fill="#D4AF37" size={40} className='mb-4' />
        </div>

        <div className="hire-a-trainer mb-4">
          <div className="hire-a-trainer-card">
            <img src={GymvideoImg} width={100} height={100} className='img-fluid' alt="" />
            <TextCom color={'#D4AF37'} align={'center'} size={18}>Tin Mg</TextCom>
          </div>
          <div className="hire-a-trainer-card">
            <img src={GymvideoImg} width={100} height={100} className='img-fluid' alt="" />
            <TextCom color={'#D4AF37'} align={'center'} size={18}>Tin Mg</TextCom>
          </div>
        </div>
      </div>
      <div className="container-fluid mb-5">
        <div className="d-flex justify-content-start align-items-center gap-5 w-100 mb-4">
          <div className="d-flex flex-column justify-content-center align-items-center gap-3" onClick={() => navigate("/app/workout")}>
            <div className="workout-function">
              <img src={Workout} width={`${CheckMediaWidth() ? '40' : '80'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={'#D4AF37'} align={'center'} size={18}>Workout</TextCom>
          </div>

          <div className="d-flex flex-column justify-content-center align-items-center gap-3">
            <div className="workout-function">
              <img src={Training} width={`${CheckMediaWidth() ? '40' : '80'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={'#D4AF37'} align={'center'} size={18}>Training</TextCom>
          </div>

          <div className="d-flex flex-column justify-content-center align-items-center gap-3" onClick={() => navigate('/app/add-food')}>
            <div className="workout-function">
              <img src={AddFood} width={`${CheckMediaWidth() ? '40' : '80'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={'#D4AF37'} align={'center'} size={18}>Add Food</TextCom>
          </div>

          <div className="d-flex flex-column justify-content-center align-items-center gap-3" onClick={() => navigate('/app/add-water')}>
            <div className="workout-function">
              <LuGlassWater stroke='black' size={`${CheckMediaWidth() ? '40' : '80'}`} />
            </div>
            <TextCom color={'#D4AF37'} align={'center'} size={18}>Add Water</TextCom>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-start gap-3">
          <div className="workout-video" style={{ width: 'fit-content' }}>
            <img src={TrainerProfile} width={`${CheckMediaWidth() ? '30' : '40'}`} height={`${CheckMediaWidth() ? '30' : '40'}`} />
            <TextCom size={18}>Trainer Profile</TextCom>
          </div>
          <div className="workout-video" style={{ width: 'fit-content' }}>
            <img src={ChangeMemberPlan} width={`${CheckMediaWidth() ? '30' : '40'}`} height={`${CheckMediaWidth() ? '30' : '40'}`} />
            <TextCom size={18}>Change Member Plan</TextCom>
          </div>
        </div>

      </div>

      <section className="container">
        <TextCom color={'#D4AF37'} className='mb-3' size={20}>Free videos</TextCom>
        <div className="row">
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} className='img-fluid' />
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