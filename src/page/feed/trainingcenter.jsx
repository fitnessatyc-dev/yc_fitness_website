import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { BiRightArrowAlt } from "react-icons/bi";
import PureModal from 'react-pure-modal';
import { RxCross2 } from "react-icons/rx";

import { BsFillArrowUpSquareFill } from 'react-icons/bs'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { AiOutlineArrowUp, AiFillPlayCircle } from 'react-icons/ai'
import { LuGlassWater } from 'react-icons/lu'
import { GetUser, bankInfoAPI, getAllTrainerProfile, getPersonalWorkOutVideo, userLogin } from '../../store'
import { StyledTrainingCenter } from "../../theme"
import { CheckMediaWidth, PageHeader, TextCom } from "../../component"

import Muscle from '../../../assets/muscle.svg'

import Training from '../../../assets/training.svg'
import TrainerProfile from '../../../assets/trainerprofile.svg'
import ChangeMemberPlan from '../../../assets/changememberplan.svg'
import AddFood from '../../../assets/addfood.svg'
import WaterCup from '../../../assets/cup.png'
import Workout from '../../../assets/workout.svg'
import { callAllChannel } from '../../store/chat/chatSlice';
import { HiMiniUserGroup } from 'react-icons/hi2';
import { useTheme } from 'styled-components';
import { FaInfoCircle } from 'react-icons/fa';

const TrainingCenter = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const userData = useSelector((state) => state.auth.user_data)
  const memberInfo = useSelector((state) => state.auth.userLogin_data?.data?.user)
  const [data, setData] = useState([])
  const [onPlay, setOnPlay] = useState(0)
  const [modal, setModal] = useState(false)
  const [trainer,setTrainer]=useState([])
  const [trainerListModal,setTrainerListModal] = useState(false)
  const [trainingChatModal,setTrainingChatModal] = useState(false)
  const [trainingChatList, setTrainingChatList] = useState([])
  const [selectedWorkout, setSelectedWorkout] = useState(null);
  const [showWorkoutModal, setShowWorkoutModal] = useState(false);
  const theme = useTheme();
  const CallApi =async ()=>{
      await dispatch(bankInfoAPI());
    
      const obj = {
        filters: "[('place','=','home'),('free_video','=','true')]",
    }
    const result = await dispatch(getPersonalWorkOutVideo(obj))
    console.log("workout videos", result)
    if(result.payload?.data && result.payload?.data.results.length > 0){

      setData(result.payload.data.results)
    }

    const obj2={
      filters: "[('client_type','=','trainer'),('trainer_request_id','!=',None)]"
    }
    const result2 = await dispatch(getAllTrainerProfile(obj2))
    setTrainer(result2.payload.data.results)

  }

  useEffect(() => {
   CallApi()
   console.log("user data", userData ,userData.client_type === 'gym_member' && (userData?.member_plan_id?.res_video_group == null))
  }, [])

  const OnPopUpPlayVd = () => {
    setModal(true)
  }

  const onTrainingClick = async () => {
    // const obj = {
            
    //   trainer_chat : true
    // }
    // const res = await dispatch(callAllChannel(obj))
    // console.log("chat details",res)
    // if(res.payload && res.payload.channels.length > 0){
    //     console.log("chat details 101", res.payload)
    //     setTrainingChatList(res.payload.channels)
    //     setTrainingChatModal(true)
    // }
    navigate(`/chat-list`, { state: {from : "training"} });
  }


  return (
    <StyledTrainingCenter className='container-fluid'>
      <PageHeader />

      {
        userData.client_type === 'gym_member' && 
        <div className='member-card'>
          <h2>YC Fitness Member Card</h2>
          <h1>{memberInfo && memberInfo.member_info && memberInfo.member_info.member_plan}</h1>
          <div className='d-flex justify-content-between align-items-center gap-3'>
            <p>{memberInfo && memberInfo.client_code && memberInfo.client_code}</p>
            <p>Expire Date  - {memberInfo && memberInfo.member_info && memberInfo.member_info.expired_date}</p>
          </div>
        </div>
      }

      {
        
          userData.client_type !== 'gym_member' && userData.client_type !== 'trainer' &&
        <>
      <div className="container-fluid d-flex justify-content-between align-items-center mb-4">
        <div className="cursor-pointer d-flex justify-content-center align-items-center gap-2 pe-auto">
          <div className='d-flex justify-content-center align-items-center gap-3' onClick={() => navigate('/app/become-a-trainer', { state: { from: 'upgrade' } })}>
            <div className="muscle">
              <img src={Muscle} alt="" className='img-fluid' />
            </div>
            <TextCom color={theme.textColor}>Become a Trainer</TextCom>
          </div>
        </div>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <Link to={'/app/upgrade-member-plan'}  className='d-flex justify-content-center align-items-center gap-3'>
            <div className="muscle">
              <AiOutlineArrowUp size={30} fill='black' />
            </div>
            <TextCom color={theme.textColor}>Upgrade Member Plan</TextCom>
          </Link>
        </div>
      </div>
      <div className='container-fluid'>
        <div className="d-flex justify-content-between align-items-center">
          <TextCom color={theme.textColor} size={24} className='mb-4'>Hire a Trainer</TextCom>
          <BiRightArrowAlt fill={theme.textColor} size={40} className='mb-4 cursor-pointer' onClick={()=>setTrainerListModal(true)}/>
        </div>

        <div className="hire-a-trainer mb-4">
          {
            trainer.map((item,idx)=>{
            if(idx<3){
              return(
          <div className="hire-a-trainer-card cursor-pointer" onClick={()=>navigate(`/profile/${item.id}/${item.partner_id}`)}>
            <img src={item.image_1920} width={100} height={100} alt="" style={{borderRadius:'8px'}}/>
            <TextCom color={theme.textColor} align={'center'} size={18}>{item.name}</TextCom>
          </div>
              )
            }
})
          }
        </div>
      </div>
      </>
      }
      {
        userData.client_type !== 'user' &&
      <div className="container-fluid mb-5">
        <div className="d-flex justify-content-between align-items-center gap-5 w-100 mb-4">
          {
            userData.client_type === 'gym_member' && (userData?.member_plan_id?.res_video_group === true) && 
          <div className="d-flex flex-column justify-content-center align-items-center gap-3 position-relative" onClick={() => {
            if(userData.need_info === true){
              navigate("/app/ump-1")
            }else{

              navigate("/app/workout")
            }
          }}>
            <div className="workout-function">
              <img src={Workout} width={`${CheckMediaWidth() ? '160' : '160'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={theme.textColor} align={'center'} size={18}>Workout</TextCom>
            {/* <div className='count-bubble bg-danger'>
              {userData.total_trainer_unread_count}
            </div> */}
          </div>
          }
          {
            (userData.client_type === 'gym_member' || userData.client_type === "king")  && (userData?.member_plan_id?.res_video_group === null) && 
          <div className="d-flex flex-column justify-content-center align-items-center gap-3 position-relative" onClick={() => onTrainingClick()}>
            <div className="workout-function">
              <img src={Training} width={`${CheckMediaWidth() ? '160' : '160'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={theme.textColor} align={'center'} size={16}>Training</TextCom>
            <div className='count-bubble bg-danger'>
              {userData.total_trainer_unread_count}
            </div>
          </div>
          }
          

          {
            userData.client_type === 'trainer' &&
          <div className="d-flex flex-column justify-content-center align-items-center gap-3 position-relative" onClick={() => onTrainingClick()}>
            <div className="workout-function">
              <img src={Training} width={`${CheckMediaWidth() ? '160' : '160'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={theme.textColor} align={'center'} size={16}>Training</TextCom>
            <div className='count-bubble bg-danger'>
              {userData.total_trainer_unread_count}
            </div>
          </div>
          }

          <div className="d-flex flex-column justify-content-center align-items-center gap-3" onClick={() => navigate('/app/add-food')}>
            <div className="workout-function">
              <img src={AddFood} width={`${CheckMediaWidth() ? '160' : '160'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={theme.textColor} align={'center'} size={16}>Add Food</TextCom>
          </div>

          <div className="d-flex flex-column justify-content-center align-items-center gap-3" onClick={() => navigate('/app/add-water')}>
            <div className="workout-function">
            <img src={WaterCup} width={`${CheckMediaWidth() ? '160' : '160'}`} height={`${CheckMediaWidth() ? '40' : '80'}`} alt="" className='img-fluid roundImg' />
            </div>
            <TextCom color={theme.textColor} align={'center'} size={16}>Add Water</TextCom>
          </div>
        </div>
        <div className="d-flex justify-content-between align-items-start gap-3">
          {
            userData.client_type === 'trainer' &&
          
          <Link to="/app/become-a-trainer" className="workout-video text-black" style={{ width: 'fit-content' }}>
            <img src={TrainerProfile} width={`${CheckMediaWidth() ? '30' : '40'}`} height={`${CheckMediaWidth() ? '30' : '40'}`} />
            <TextCom size={18}>Trainer Profile</TextCom>
          </Link>
          }
          {
             userData.client_type !== 'trainer' &&
          <Link to={'/app/upgrade-member-plan'} state={"upgradeMember"} className="workout-video" style={{ width: 'fit-content' }}>
            <img src={ChangeMemberPlan} width={`${CheckMediaWidth() ? '30' : '40'}`} height={`${CheckMediaWidth() ? '30' : '40'}`} />
            <TextCom size={18} color='black'>Change Member Plan</TextCom>
          </Link>
          }
        </div>

      </div>
      }

      <section className="container">
        <TextCom color={theme.textColor} className='mb-3' size={20}>Free videos</TextCom>
        <div className="row">
        {
                    data.map((item, idx) => (
                      <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`} key={item.id}>
                        <div className="workout-video">

                          <video controls="" preload="metadata" style={{ width: '50%' }}>
                            <source src={`${item.video}#t=0.1`} type="video/mp4" />
                          </video>
                          {/* <img src={`${item.video}#t=0.1`} width='90' height='90' alt="" className='img-fluid roundImg' /> */}
                          <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-2'>
                            <div className='d-flex justify-content-between align-items-center w-100 '>
                              <TextCom align='left' className='workout-name' size='18'>{item.name}</TextCom>
                              <FaInfoCircle
                                size='20'
                                className='workout-info-trigger'
                                onClick={() => {
                                  setSelectedWorkout(item);
                                  setShowWorkoutModal(true);
                                }}
                              />
                            </div>
                            <AiFillPlayCircle size={40} className='img-fluid workout-vd-play' onClick={() => [setOnPlay(idx), OnPopUpPlayVd()]} />
                          </div>
                        </div>
                      </div>
                    ))
                  }

        </div>
      </section>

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
          <br />
          <video controls="control" autoPlay preload="metadata"  className='video-controll'>
            <source src={`${data[onPlay]?.video}#t=0.1`} type="video/mp4" />
          </video>
        </div>
      </PureModal>

      <PureModal
      isOpen={showWorkoutModal}
      onClose={() => {
        setShowWorkoutModal(false);
        return true;
      }}
      scrollable
      replace
    >
      {selectedWorkout && (
        <div className="modalForm workout-info-modal">
          <TextCom as="h2" size="30px" className="mb-3 text-center">
            {selectedWorkout.name}
          </TextCom>

          <div className="row">
            <div className="col-6 mb-1"><strong>Calories:</strong> {selectedWorkout.calory} kcal</div>
            <div className="col-6 mb-1"><strong>Sets:</strong> {selectedWorkout.sets_count}</div>
            <div className="col-6 mb-1"><strong>Reps:</strong> {selectedWorkout.reps_count}</div>
            <div className="col-6 mb-1"><strong>Level:</strong> {selectedWorkout.proficient_level}</div>
            <div className="col-6 mb-1"><strong>Place:</strong> {selectedWorkout.place}</div>
            <div className="col-6"><strong>Day:</strong> {selectedWorkout.day}</div>
          </div>
        </div>
      )}
    </PureModal>

      <PureModal
        replace={true}
        isOpen={trainerListModal}
        scrollable={true}
        onClose={() => {
          setTrainerListModal(false);
          return true;
        }}
      >

        <div className="modalForm tainer-list-modal">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>All Trainer List</TextCom>
            <br />
            {
            trainer.map((item)=>(
          <div className="d-flex justify-content-start align-items-center gap-3 mb-4 cursor-pointer"  onClick={()=>navigate(`/profile/${item.id}/${item.partner_id}`)}>
            <img src={item.image_1920} width={40} height={40} alt="" style={{borderRadius:'8px'}}/>
            <TextCom align={'center'} size={18}>{item.name}</TextCom>
          </div>
            ))
          }
          </div>
        </div>
      </PureModal>

      <PureModal
        replace={true}
        isOpen={trainingChatModal}
        scrollable={true}
        onClose={() => {
          setTrainerListModal(false);
          return true;
        }}
      >

        <div className="modalForm tainer-list-modal">
          <div className="d-flex justify-content-center align-items-center cross-sign" onClick={() => { setTrainingChatModal(false); return true }}>
            <RxCross2 size={25} />
          </div>
          <TextCom as='h2' size='40px' className="p-2">Training Chat List</TextCom>
          {
            trainingChatList && trainingChatList.length > 0 ?
            trainingChatList.map((chat,idx) => {
              const chatMembers = chat.channel.channelMembers[0][1].filter((person, index) => {
                if(person.persona.partner.user.id !== userData.id){
                  return person
                }
              })
              return <Link to={`/message/${chat.id}`} state={"trainer_chat"}  className="groupItem mx-3 mb-3 d-flex align-items-center gap-2 text-black" key={idx}>
              <div className="group-circle">
                {
                  chat.channel?.channel_type === "channel" ? 
                  <HiMiniUserGroup size={30} fill="black" />
                  :
                  
                  <img src={chatMembers.length > 0 ? chatMembers[0].persona.partner.image_1920 : ""} style={{width : "50px", height: "50px", borderRadius : "50%"}}/>
                }
                
              </div>
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <TextCom color={'balck'} size={'18'}>
                {chat.channel?.channel_type === "channel" ? chat.name : chatMembers.length > 0 ? chatMembers.map((member) => {return member.persona.partner.name}) : ""
              }
                  </TextCom>
                
              </div>
            </Link>
            })
            :
            <TextCom as='h3' size='40px' color='black'>No Training Chat</TextCom>
          }
        </div>

        </PureModal>

    </StyledTrainingCenter>
  )
}
export { TrainingCenter }