import { Link } from 'react-router-dom';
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
import { CiHeart } from "react-icons/ci";
import { TextCom, ButtonCom } from '../../component'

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
            <ButtonCom icon={<CgGym size={25} />} >Fitness</ButtonCom>
            </Link>
            <Link to={'/profile'}>
            <ButtonCom icon={<BiWorld size={25} />}>Social</ButtonCom>
            </Link>
            <ButtonCom icon={<IoCartOutline size={25} />}>&nbsp;&nbsp;Shop&nbsp;&nbsp;</ButtonCom>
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

          <div className="post">
            <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
              <div className='d-flex justify-content-start align-items-center gap-2'>
                <img src={ProfileImg} alt="" width={50} height={50} />
                <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                  <div className="d-flex justify-content-start align-items-center gap-1">
                    <TextCom color={'#D4AF37'} size={20}>Mg Mya</TextCom>
                    <GiCutDiamond fill="#b9f2ff " />
                  </div>
                  <TextCom color={'#D4AF37'} size={16}>24 Sep 2023, 2:31PM</TextCom>
                </div>
              </div>
              <BsThreeDotsVertical fill='#D4AF37' size={25} />
            </div>
            <img src={Motorcycle} alt="" className='img-fluid' />
            <div className="d-flex justify-content-between align-items-center mt-3">
              <div className='d-flex justify-content-start align-items-center gap-3'>
                <div className="d-flex justify-content-start align-items-center gap-1">

                  <CiHeart fill='#D4AF37' size={25}  />
                  <TextCom color={'#D4AF37'}>988</TextCom>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <FiMessageCircle  fill='#D4AF37' size={25} />
                  <TextCom color={'#D4AF37'}>188</TextCom>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <RiShareForwardLine  fill='#D4AF37' size={25} />
                  <TextCom color={'#D4AF37'}>2</TextCom>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <FaRegEye  fill='#D4AF37' size={25} />
                  <TextCom color={'#D4AF37'}>8</TextCom>
                </div>

              </div>
            </div>
          </div>
          <div className="post ">
            <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
              <div className='d-flex justify-content-start align-items-center gap-2'>
                <img src={ProfileImg} alt="" width={50} height={50} />
                <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                  <div className="d-flex justify-content-start align-items-center gap-1">
                    <TextCom color={'#D4AF37'} size={20}>Mg Mya</TextCom>
                    <GiCutDiamond fill="#b9f2ff " />
                  </div>
                  <TextCom color={'#D4AF37'} size={16}>24 Sep 2023, 2:31PM</TextCom>
                </div>
              </div>
              <BsThreeDotsVertical fill='#D4AF37' size={25} />
            </div>
            <img src={Motorcycle} alt="" className='img-fluid' />
            <div className="d-flex justify-content-between align-items-center mt-3">
              <div className='d-flex justify-content-start align-items-center gap-3'>
                <div className="d-flex justify-content-start align-items-center gap-1">

                  <CiHeart fill='#D4AF37' size={25}  />
                  <TextCom color={'#D4AF37'}>988</TextCom>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <FiMessageCircle  fill='#D4AF37' size={25} />
                  <TextCom color={'#D4AF37'}>188</TextCom>
                </div>
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <RiShareForwardLine  fill='#D4AF37' size={25} />
                  <TextCom color={'#D4AF37'}>2</TextCom>
                </div>
              </div>
              <div>
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <FaRegEye  fill='#D4AF37' size={25} />
                  <TextCom color={'#D4AF37'}>8</TextCom>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </StyledProfileHome>
  )
}
export { MainProfile }