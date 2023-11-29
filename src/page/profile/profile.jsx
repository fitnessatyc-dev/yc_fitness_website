import { Link } from 'react-router-dom';
import { Gallery } from "react-grid-gallery";
import { GiCutDiamond, GiWeightLiftingUp } from 'react-icons/gi'
import { IoArrowRedoOutline } from "react-icons/io5";
import { CgGym } from "react-icons/cg";
import { BsFillPeopleFill } from "react-icons/bs";
import { BiRightArrowAlt } from "react-icons/bi";
import { BiWorld } from "react-icons/bi";
import { IoCartOutline } from "react-icons/io5";
import { FaThumbsUp } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { FiMessageCircle } from "react-icons/fi";
import { IoMdPhotos } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { RiShareForwardLine } from "react-icons/ri";
import { HiPencil } from "react-icons/hi";
import { FaRegEye } from "react-icons/fa";
import { StyledProfileHome } from '../../theme'
import ProfileBg from '../../../assets/profilebg.svg'
import ProfileImg from '../../../assets/profileimg.svg'
import SquareAungAung from '../../../assets/sqaungaung.svg'
import Motorcycle from '../../../assets/motorcycle.svg'
import paris from '../../../assets/paris.jpeg'
import { CiHeart } from "react-icons/ci";
import { TextCom, ButtonCom, VideoPlayer, Post } from '../../component'

const images = [
  {
     src: "https://c2.staticflickr.com/9/8817/28973449265_07e3aa5d2e_b.jpg",
     width: 320,
     height: 374,
     caption: "After Rain (Jeshu John - designerspics.com)",
  },
  {
    src: "https://c2.staticflickr.com/9/8817/28973449265_07e3aa5d2e_b.jpg",
    width: 320,
    height: 374,
    caption: "After Rain (Jeshu John - designerspics.com)",
 },
//  {
//   src: "https://c2.staticflickr.com/9/8817/28973449265_07e3aa5d2e_b.jpg",
//   width: 320,
//   height: 374,
//   caption: "After Rain (Jeshu John - designerspics.com)",
// },
//   {
//      src: "https://c2.staticflickr.com/9/8356/28897120681_3b2c0f43e0_b.jpg",
//      width: 320,
//      height: 374,
//     //  tags: [
//     //     { value: "Ocean", title: "Ocean" },
//     //     { value: "People", title: "People" },
//     //  ],
//      alt: "Boats (Jeshu John - designerspics.com)",
//   },
//   {
//      src: "https://c4.staticflickr.com/9/8887/28897124891_98c4fdd82b_b.jpg",
//      width: 320,
//      height: 374,
    
//   },
//   {
//      src: '../../../assets/paris.jpeg',
//      width: 320,
//      height: 374,
//   }
];

const MainProfile = () => {
  return (
    <StyledProfileHome>
      <div className="banner">
        <img src={ProfileBg} alt="" className='w-100' />
      </div>
      <div className="profile-info">
        <div className="d-flex justify-content-start align-items-center gap-4 mb-3">
          <div className="profile-img">
            <img src={ProfileImg} alt="" width={100} height={100} />
          </div>
          <div>
            <div className="d-flex justify-content-start align-items-center gap-1">
              <TextCom color={'#D4AF37'} size={20} className={'fw-bold'}>Mg Mya</TextCom>
              <GiCutDiamond fill="#b9f2ff " />
              <HiPencil fill='#D4AF37' />
            </div>
            <div className="d-flex justify-content-start align-items-center gap-1 mb-3">
              <TextCom color={'#D4AF37'} size='16'>Bio</TextCom>
              <HiPencil fill='#D4AF37' />
            </div>
            <div className="d-flex justify-content-start align-items-center gap-1">
              <ButtonCom className='px-3'>Edit Profile</ButtonCom>
              <ButtonCom icon={<IoArrowRedoOutline size={23} />} />
              <BsThreeDotsVertical fill='#D4AF37' size={25} />
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <div className='d-flex justify-content-left align-items-center gap-5'>
            <div className="d-flex justify-content-left align-items-center flex-column">

              <TextCom color={'#D4AF37'} size={23}>298 K</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Friend</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={'#D4AF37'} size={23}>100</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Posts</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={'#D4AF37'} size={23}>20</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Shop Posts</TextCom>
            </div>
          </div>
          <div className='d-flex justify-content-center align-items-center gap-3'>
            <Link to={'/profile/fitness'}>
            <ButtonCom icon={<CgGym size={25} />}  className='p-1'>Fitness</ButtonCom>
            </Link>
            <Link to={'/profile'}>
            <ButtonCom icon={<BiWorld size={25} />} className='p-1'>Social</ButtonCom>
            </Link>
            <Link>
            <ButtonCom icon={<IoCartOutline size={25} />} className='p-1'>&nbsp;&nbsp;Shop&nbsp;&nbsp;</ButtonCom>
            </Link>
          </div>
        </div>
      </div>

      <div className="news-feed">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3">
            <BsFillPeopleFill fill="#D4AF37" size={25} />
            <TextCom color={'#D4AF37'} size={'20'}>Friends</TextCom>
          </div>
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3">
            <TextCom color={'#D4AF37'} size={'20'}>See all</TextCom>
            <BiRightArrowAlt fill="#D4AF37" size={25} />
          </div>
        </div>
        <div className="friends mb-3">
          <div className="friend">
            <img src={SquareAungAung} width={80} height={80} alt="" />
            <TextCom color={'#D4AF37'}>Aung Aung</TextCom>
          </div>
          <div className="friend">
            <img src={SquareAungAung} width={80} height={80} alt="" />
            <TextCom color={'#D4AF37'}>Aung Aung</TextCom>
          </div>
        </div>
        <div className="function d-flex justify-content-start align-items-center gap-2 mb-3">
          {/* <Link to='/profile'> */}
          <ButtonCom icon={<IoMdPhotos size={25} />} className='py-1'>&nbsp;Photos&nbsp;</ButtonCom>
          {/* </Link> */}
          <ButtonCom icon={<MdBlock size={25} />} className='py-1'>Blocked&nbsp;</ButtonCom>
          <ButtonCom icon={<FaThumbsUp size={25} />} className='py-1'>FeedBack</ButtonCom>
        </div>

        <div className="post-and-activites">
          <TextCom color={'#D4AF37'} className={'mb-3'}>Posts and activities</TextCom>

          <Post/>
          <Post/>
          <Post sharepost={true}/>
          {/* <div className="post">
        <VideoPlayer/>
          </div> */}
        </div>
      </div>
    </StyledProfileHome>
  )
}
export { MainProfile }