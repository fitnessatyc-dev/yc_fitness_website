import ReactPlayer from 'react-player/youtube'
import GymVideo from '../../assets/gymvideo.mp4'
const VideoPlayer = ()=>{
return(
  <>
  {/* <video src={GymVideo} loop controls={true} width={'100%'}/> */}
<ReactPlayer url={'https://youtu.be/tUykoP30Gb0'} 
controls={true}
width={'100%'}
/>
</>
)

}

export {VideoPlayer}