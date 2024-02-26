import { useState } from 'react';
import { BsFillPeopleFill } from "react-icons/bs";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaThumbsUp } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { IoMdPhotos } from "react-icons/io";
import { StyledProfileHome } from '../../theme'
import SquareAungAung from '../../../assets/sqaungaung.svg'

import { TextCom, ButtonCom, Post, ProfileBlock } from '../../component'

const MainProfile = () => {
  return (
    <StyledProfileHome>
      <ProfileBlock />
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

          {/* <Post />
          <Post />
          <Post sharepost={true} /> */}
        </div>
      </div>

    </StyledProfileHome>
  )
}
export { MainProfile }