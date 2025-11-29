import { useCallback, useEffect, useState } from 'react';
import { BsFillPeopleFill } from "react-icons/bs";
import { BiRightArrowAlt } from "react-icons/bi";
import { FaThumbsUp } from "react-icons/fa6";
import { MdBlock } from "react-icons/md";
import { IoMdPhotos } from "react-icons/io";
import { StyledProfileHome } from '../../theme'
import SquareAungAung from '../../../assets/sqaungaung.svg'

import { TextCom, ButtonCom, Post, ProfileBlock, CheckMediaWidth } from '../../component'
import { useDispatch, useSelector } from 'react-redux';
import { getAllShopList, getAllShopPostList, getMainPost } from '../../store';
import { useNavigate, useParams } from 'react-router-dom';
import { useTheme } from 'styled-components';

const TextWithToggle = ({ text, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const renderText = () => {
    if (isExpanded || text?.length <= maxLength) {
      return text;
    }
    return text?.substring(0, maxLength) + '...';
  };

  return (
    <div>
      <TextCom size={18} color={'black'}>{renderText()}</TextCom>
      {text?.length > maxLength && (
        <div className="d-flex align-items-center justify-content-end">
        {/* <button onClick={toggleExpand} style={{backgroundColor : "transparent", border : 'none', color : 'black'}}>
          {isExpanded ? 'See Less' : 'See More'}
        </button> */}
        </div>
      )}
    </div>
  );
};

const OtherProfileShop = () => {
  const theme = useTheme()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {userID:otherUserID, partnerID:otherPartnerID} = useParams()
  const otherUserData = useSelector((state) => state.auth.otherUser_data);
  const userData = useSelector((state) => state.auth.user_data);
  const [shopData, setShopData] = useState([])
  const [makeFunc, setMakeFunc] = useState(false)

  const apiCalling = async () => {
    const obj = {
      filters: `[('partner_id','=',${otherPartnerID})]`,
      // "offset": 3,
      // "limit": 10,
      order: "create_date desc"
    }
    const result = await dispatch(getAllShopPostList(obj))
    console.log('result', result)
    setShopData(result.payload.data.results)

  }
  useEffect(() => {
    apiCalling()
  }, [makeFunc])
  // console.log('adf', shopData)
  useEffect(() => {
    apiCalling()
  }, [])

  return (
    <StyledProfileHome>
      <ProfileBlock otherProfile={true}/>
      <div className="news-feed">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3">
            <BsFillPeopleFill fill={theme.textColor} size={25} />
            <TextCom color={theme.textColor} size={'20'}>Friends</TextCom>
          </div>
          <div className="d-flex justify-content-center gap-3 align-items-center mb-3">
            <TextCom color={theme.textColor} size={'20'}>See all</TextCom>
            <BiRightArrowAlt fill={theme.textColor} size={25} />
          </div>
        </div>
        <div className="friends mb-3">
          <div className="friend">
            <img src={SquareAungAung} width={80} height={80} alt="" />
            <TextCom color={theme.textColor}>Aung Aung</TextCom>
          </div>
          <div className="friend">
            <img src={SquareAungAung} width={80} height={80} alt="" />
            <TextCom color={theme.textColor}>Aung Aung</TextCom>
          </div>
        </div>
        <div className="function d-flex justify-content-start align-items-center gap-2 mb-3">
          {/* <Link to='/profile'> */}
          <ButtonCom icon={<IoMdPhotos size={25} />} className='py-1'>&nbsp;Photos&nbsp;</ButtonCom>
          {/* </Link> */}
          {/* <ButtonCom icon={<MdBlock size={25} />} className='py-1'>Blocked&nbsp;</ButtonCom> */}
          <ButtonCom icon={<FaThumbsUp size={25} />} className='py-1'>FeedBack</ButtonCom>
        </div>

        <div className="post-and-activites">
          <TextCom color={theme.textColor} className={'mb-3'}>Posts and activities</TextCom>

          <div className="items-list mt-4">
            <div className="container-fluid">
              <div className="row">
                {
                  shopData?.map((item, idx) => (
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0 position-relative profile-shop`} key={idx}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <div className="position-relative">
                          <img src={item.media_line[0]?.image} width={100} height={100} style={{ border: '1px solid gray', objectFit: 'contain' }} alt="" />
                          <div className="d-flex position-absolute justify-content-center align-items-center" style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid gray', right: 0, bottom: 10 }}>
                            <TextCom>{item.media_line.length}</TextCom>
                          </div>
                        </div>
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          {/* <TextCom size={24}>{item?.caption}</TextCom> */}
                          <TextWithToggle text={item?.caption ? item.caption : ''} maxLength={20} />
                          <TextCom>{item.price} {item.currency}</TextCom>
                          <TextCom align={'end'} className='w-100 cursor-pointer' onClick={() => navigate(`/app/shop/${userData.partnerID}/${item.id}/shop-item-detail/${item.id}`, { state: { ownerName: userData.name } })}>View all</TextCom>
                        </div>
                      </div>
                    </div>
                  ))
                }
              </div>
            </div>
          </div>
          {/* <Post />
          <Post sharepost={true} /> */}
        </div>
      </div>

    </StyledProfileHome>
  )
}
export { OtherProfileShop }