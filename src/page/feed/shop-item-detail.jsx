import { useState } from "react";
import { RightSideChatActivity, ShopItemDetailCard, TextCom } from "../../component"
import { StyledShopItemDetail } from "../../theme"
import { FaArrowUp } from "react-icons/fa";
import { TbHomePlus } from "react-icons/tb";
import { ImStarFull } from "react-icons/im";
import { ImStarEmpty } from "react-icons/im";
import { AiFillMessage } from "react-icons/ai";
import SweetAlert2 from "react-sweetalert2";

const ShopItemDetail = () => {
  const [changeStar, setChangeStar] = useState(false)
  const [swalProps, setSwalProps] = useState({});

  const AddfullStar = (value)=>{
    const star = document.querySelectorAll('.star')
    console.log(star)
    for(let i = 0;star.length;i++){
      if(i<=value){
        star[i].setAttribute(`style`,`
          fill: #D4AF37 !important;
        `)
      }else{
        star[i].setAttribute(`style`,`
          fill: gray !important;
        `)
      }
    }
  } 
  const Feedback = ()=>{
    setSwalProps({
      show: true,
      didClose:()=>{
        setSwalProps({...swalProps,show:false})
      }
  }); 
  }
  return (
    <StyledShopItemDetail>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shop-item-detail">
              <div className="d-flex justify-content-start align-items-center">
                <TextCom color={'#D4AF37'} size={24}>Shop</TextCom>
              </div>
              <div className="mt-4 d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'} className='fw-bold' size={22}>Kyaw Gyis' Shop</TextCom>
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-color cursor-pointer" onClick={() => Feedback()}>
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
              <ShopItemDetailCard />
            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
        <SweetAlert2 {...swalProps}>
          <h5>
          How was your experience getting help with this shop?
          </h5>
        <div>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(0)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(1)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(2)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(3)}/>
          <ImStarFull size={25} className="star mr-2 cursor-pointer" style={{fill:'gray'}} onClick={()=>AddfullStar(4)}/>
        </div>
            </SweetAlert2>
      </div>
    </StyledShopItemDetail>
  )
}

export { ShopItemDetail }