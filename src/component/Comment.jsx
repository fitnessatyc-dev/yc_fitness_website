import { useState } from "react";
import { TextCom } from "./TextCom"
import { CiHeart } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import ProfileImg from '../../assets/profileimg.svg'
import { StyledComment } from "../theme";
import { IoIosSend } from "react-icons/io";

const CommentSection = () => {
  const [isMainShow,setIsMainShow] = useState(false)
  const [isSecondaryShow,setIsSecondaryShow] = useState(false)
  const ReplyComment = ()=>{
    setIsMainShow((prev)=>!prev)
  }
  const ReplySecondary = ()=>{
    setIsSecondaryShow((prev)=>!prev)
  }
  return (
    <StyledComment>
      <div className="comment-section d-flex justify-content-start align-items-start gap-3 mt-4">
        <img src={ProfileImg} alt="" width={50} height={50} />
        <div className="comment-all">
          <div className="specfic-comment">
            <div className="comment-sector">
              <TextCom color='#D4AF37' size={18} className={'fw-bold'}>Someone</TextCom>
              <TextCom color='#D4AF37' size={16} className={'mx-3'}>Your Pic is Perfect! </TextCom>
            </div>
            <div className="function-comment d-flex justify-content-start align-items-start gap-3">
              <div className="d-flex justify-content-start align-items-center gap-1">

                <CiHeart fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>988</TextCom>
              </div>
              <div className="d-flex justify-content-start align-items-center gap-1 c-unset" onClick={()=>ReplyComment()}>
                <FiMessageCircle fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>188</TextCom>
              </div>
            </div>
          </div>
          <div className={`main-reply ${isMainShow ? 'h-100' : 'h-0'} overflow-hidden mt-3 d-flex justify-content-between align-items-center gap-2`}>
            <textarea placeholder="Add a comment..." className="text-area"></textarea>
            <IoIosSend fill="#D4AF37" size={30} onClick={()=>ReplyComment()}/>
          </div>
        </div>
      </div>
      <div className="secondary-comment-section d-flex justify-content-start align-items-start gap-3 mt-4">
        <div className="borderLine"></div>
        <img src={ProfileImg} alt="" width={50} height={50} />
        <div className="comment-all">
          <div className="specfic-comment">
            <div className="comment-sector">
              <TextCom color='#D4AF37' size={18} className={'fw-bold'}>Someone 2</TextCom>
              <TextCom color='#D4AF37' size={16} className={'mx-3'}>Thanks </TextCom>
            </div>
            <div className="function-comment d-flex justify-content-start align-items-start gap-3">
              <div className="d-flex justify-content-start align-items-center gap-1">
                <CiHeart fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>988</TextCom>
              </div>
              <div className="d-flex justify-content-start align-items-center gap-1 c-unset"
              onClick={()=>ReplySecondary()}
              >
                <FiMessageCircle fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>188</TextCom>
              </div>
            </div>
          </div>
          <div className={`main-reply ${isSecondaryShow ? 'h-100' : 'h-0'} overflow-hidden mt-3 d-flex justify-content-between align-items-center gap-2`}>
            <textarea placeholder="Add a comment..." className="text-area"></textarea>
            <IoIosSend fill="#D4AF37" size={30} onClick={()=>ReplySecondary()}/>
          </div>
        </div>
      </div>
    </StyledComment>
  )
}
export { CommentSection }