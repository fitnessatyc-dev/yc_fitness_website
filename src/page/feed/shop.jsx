import { useState, useLayoutEffect } from "react";
import { BiRightArrowAlt } from "react-icons/bi";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { IoMusicalNotes } from "react-icons/io5";
import { FaCarRear } from "react-icons/fa6";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { FaArrowUp } from "react-icons/fa";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import { TbHomePlus } from "react-icons/tb";
import { AiOutlineSearch } from "react-icons/ai"
import { ImStarEmpty } from "react-icons/im";
import { ImStarFull } from "react-icons/im";
import AungAung from '../../../assets/aungaung.svg'


import { StyledShop } from "../../theme"
import { TextCom, CheckMediaWidth, ButtonCom, RightSideChatActivity } from "../../component"
import { Link } from "react-router-dom";

const Shop = () => {
  const [dimensions, setDimensions] = useState(0);
  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])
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
    <StyledShop>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shop">
              <div className="d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'} size={24}>Shop</TextCom>
                <TextCom color={'#D4AF37'}></TextCom>
                <div className="d-flex justify-content-center align-items-center">
                  <textarea placeholder="Search in Shop" className="text-area"></textarea>
                  <AiOutlineSearch fill="#D4AF37" size={30} />
                </div>
              </div>

              <div className="mt-4 d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'}>Your remaining post count : 2</TextCom>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-color">
                    <FaArrowUp size={24} />
                  </div>
                  <div className="d-flex justify-content-center align-items-center gap-2 bg-color">
                    <TbHomePlus size={24} />
                    <TextCom >Rent</TextCom>

                  </div>
                </div>
              </div>
              <Link to={'/app/shop/1'}>
                <div className="list-of-shops mt-3">
                  <div className="one-of-shop d-flex justify-content-between align-items-center">
                    <div className="d-flex justify-content-start align-items-center gap-3">
                      <img src={AungAung} alt="" />
                      <div>
                        <TextCom className='fw-bold' size={20}>U Mya and Sons' Shop</TextCom>
                        <TextCom>Owner: Mg Mya</TextCom>
                        <TextCom>Total Post: 13</TextCom>
                      </div>
                    </div>

                    <div>
                      <TextCom align={'center'} className='fw-bold'>4</TextCom>
                      <ImStarFull />
                      <ImStarFull />
                      <ImStarFull />
                      <ImStarFull />
                      <ImStarEmpty />
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
      </div>
    </StyledShop>
  )
}
export { Shop }