import { useState } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { AiOutlineArrowUp, AiFillPlayCircle } from 'react-icons/ai'
import { PageHeader,TextCom,CheckMediaWidth } from "../../component"
import { StyledWorkout } from "../../theme"
import GymvideoImg from '../../../assets/gymvideo.svg'


const Workout = () => {
  const [value, setValue] = useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <StyledWorkout>
      <PageHeader header={'Workout'} />
      <div className="container-fluid">
      <Box sx={{ width: '100%', typography: 'body1' }}>
      <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }} centered>
          <TabList onChange={handleChange} centered  className={'workout-tab'} aria-label="laadfad" sx={{ 
            '.css-1aquho2-MuiTabs-indicator':{
              backgroundColor:'#D4AF37'
            }
          }}>
            <Tab label="Home" value="1" dir='' className='tab-button' />
            <Tab label="Gym" value="2" className='tab-button' />
          </TabList>
        </Box>
        <TabPanel value="1" className='p-0'>
        <section className="container mt-5 p-0">
        <div className="row">
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} mb-4`}>
            <div className="workout-video">
              <img src={GymvideoImg} width='90' height='90' alt="" className='img-fluid roundImg' />
              <div className='d-flex justify-content-between align-items-center flex-column gap-4 w-100 mx-3'>
                <TextCom align='left' className='w-100' size='18'>Belly Workout 001</TextCom>
                <AiFillPlayCircle size={40} className='img-fluid'/>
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
        </TabPanel>
        <TabPanel value="2">Gym video page</TabPanel>
      </TabContext>
    </Box>
      </div>
    </StyledWorkout>
  )
}
export { Workout }