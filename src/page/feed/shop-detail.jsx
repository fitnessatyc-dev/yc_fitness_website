import { useNavigate } from "react-router-dom";
import { StyledShopDetail } from "../../theme"
import { useState, useLayoutEffect } from "react";
import { BiRightArrowAlt } from "react-icons/bi";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { IoMusicalNotes } from "react-icons/io5";
import { FaCarRear } from "react-icons/fa6";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import { FaArrowUp } from "react-icons/fa";
import { TbHomePlus } from "react-icons/tb";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { AiFillMessage } from "react-icons/ai";
import AungAung from '../../../assets/aungaung.svg'
import Shoes from '../../../assets/erkeshoes.svg'


import { TextCom, CheckMediaWidth, ButtonCom, RightSideChatActivity } from "../../component"

const ShopDetail = () => {
  const navigate = useNavigate()
  const [changeStar, setChangeStar] = useState(false)
  const FriendInfo = ({ img, name, online }) => {
    return (
      <div className="d-flex justify-content-between align-items-center mx-3 mb-3">
        <div className="d-flex justify-content-start align-items-center gap-3">
          <img src={img} alt="" />
          <TextCom color={'#D4AF37'}>{name}</TextCom>
        </div>
        <div className={`${online ? 'green' : 'red'}`}></div>
      </div>
    )
  }

  return (
    <StyledShopDetail>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shopdetail">
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={'#D4AF37'} size={24}>Shop</TextCom>
              </div>

              <div className="mt-4 d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'} className='fw-bold' size={22}>U Mya ans Sons' Shop</TextCom>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-color cursor-pointer" onClick={() => setChangeStar((prev) => !prev)}>
                    {
                      changeStar ?
                        <ImStarFull size={24} />
                        :
                        <ImStarEmpty size={24} />
                    }
                  </div>
                  <div className="bg-color">
                    <AiFillMessage size={24} />
                  </div>
                  <div className="bg-color">
                    <FaArrowUp size={24} />
                  </div>
                  <div className="d-flex justify-content-center align-items-center gap-2 bg-color">
                    <TbHomePlus size={24} />
                    <TextCom >Rent</TextCom>
                  </div>
                </div>
              </div>

              <div className="items-list mt-4">
                <div className="container-fluid">
                  <div className="row">
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100 cursor-pointer' onClick={() => navigate('/app/shop/1/shop-item-detail/1')}>View all</TextCom>
                        </div>
                      </div>

                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100'>View all</TextCom>
                        </div>
                      </div>

                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100'>View all</TextCom>
                        </div>
                      </div>

                    </div>
                    <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-4'} pl-0`}>
                      <div className="one-item-list d-flex justify-content-start align-items-center gap-3">
                        <img src={Shoes} alt="" />
                        <div className="w-100 h-100 d-flex flex-column justify-content-between align-items-start">
                          <TextCom size={24}>Erke Shoes</TextCom>
                          <TextCom>135000 Ks</TextCom>
                          <TextCom align={'end'} className='w-100'>View all</TextCom>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
      </div>
    </StyledShopDetail>
  )
}
export { ShopDetail }