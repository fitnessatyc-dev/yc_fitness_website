import { useEffect, useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { RxCross2 } from "react-icons/rx";
import PureModal from 'react-pure-modal';
import { AiOutlineArrowUp, AiFillPlayCircle } from 'react-icons/ai'
import { PageHeader, TextCom, CheckMediaWidth } from "../../component"
import { StyledWorkout } from "../../theme"
import { useDispatch, useSelector } from 'react-redux';
import { getPersonalWorkOutVideo } from '../../store';

const Workout = () => {
  const dispatch = useDispatch()
  const userData = useSelector((state) => state.auth.user_data);
  const [value, setValue] = useState('1');
  const [modal, setModal] = useState(false)
  const [data, setData] = useState([])
  const [onPlay, setOnPlay] = useState(0)
  const daysOfWeek = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
  
  const callApi = async () => {
    console.log(value,'')
    const obj = {
      "filters": `['|',('gender','=','both'),('gender','=','${userData.gender}'),('member_type_id','=',${userData.member_plan_id.id}),('day','=','${daysOfWeek[new Date().getDay()]}'),('main_goal_body_type','=','${userData.main_goal_body_type}'),('proficient_level','=','${userData.proficient_level}'),('place','=', '${value==='1'? 'home' : 'gym'}')]`,
    }
    const result = await dispatch(getPersonalWorkOutVideo(obj))

    console.log(result, 'workout videos');
    setData(result.payload.data.results)
  }

  useEffect(() => {
    callApi()
  }, [value])

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };
  const OnPopUpPlayVd = () => {
    setModal(true)
  }
  return (
    <StyledWorkout>
      <PageHeader header={'Workout'} />
      <div className="container-fluid">
        <Box sx={{ width: '100%', typography: 'body1' }}>
          <TabContext value={value}>
            <Box sx={{ borderBottom: 1, borderColor: 'divider' }} centered>
              <TabList onChange={handleChange} centered className={'workout-tab'} aria-label="laadfad" sx={{
                '.css-1aquho2-MuiTabs-indicator': {
                  backgroundColor: '#D4AF37'
                }
              }}>
                <Tab label="Home" value="1" dir='' className='tab-button' />
                <Tab label="Gym" value="2" className='tab-button' />
              </TabList>
            </Box>
            <TabPanel value="1" className='p-0'>
              <section className="container mt-5 p-0">
                <div className="row">

                  {
                    data.map((item, idx) => (
                      <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`} key={item.id}>
                        <div className="workout-video">

                          <video controls="" preload="metadata" style={{ width: '50%' }}>
                            <source src={`${item.video}#t=0.1`} type="video/mp4" />
                          </video>
                          {/* <img src={`${item.video}#t=0.1`} width='90' height='90' alt="" className='img-fluid roundImg' /> */}
                          <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                            <TextCom align='left' className='w-100' size='18'>{item.name}</TextCom>
                            <AiFillPlayCircle size={40} className='img-fluid' onClick={() => [setOnPlay(idx), OnPopUpPlayVd()]} />
                          </div>
                        </div>
                      </div>
                    ))
                  }

                </div>
              </section>
            </TabPanel>
            <TabPanel value="2">
            <section className="container mt-5 p-0">
                <div className="row">

                  {
                    data.map((item, idx) => (
                      <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`} key={item.id}>
                        <div className="workout-video">

                          <video controls="" preload="metadata" style={{ width: '50%' }}>
                            <source src={`${item.video}#t=0.1`} type="video/mp4" />
                          </video>
                          {/* <img src={`${item.video}#t=0.1`} width='90' height='90' alt="" className='img-fluid roundImg' /> */}
                          <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                            <TextCom align='left' className='w-100' size='18'>{item.name}</TextCom>
                            <AiFillPlayCircle size={40} className='img-fluid' onClick={() => [setOnPlay(idx), OnPopUpPlayVd()]} />
                          </div>
                        </div>
                      </div>
                    ))
                  }

                </div>
              </section>

            </TabPanel>
          </TabContext>
        </Box>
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
          <br />
          <video controls="control" autoPlay preload="metadata" className='video-controll'>
            <source src={`${data[onPlay]?.video}#t=0.1`} type="video/mp4" />
          </video>
        </div>
      </PureModal>
    </StyledWorkout>
  )
}
export { Workout }