import { useState } from "react";
import { TextCom } from "./TextCom"
import { CiHeart } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import ProfileImg from '../../assets/profileimg.svg'
import { StyledComment } from "../theme";
import { IoIosSend } from "react-icons/io";

const CommentSection = ({ listComment }) => {
  const [isMainShow, setIsMainShow] = useState(false)
  const [isSecondaryShow, setIsSecondaryShow] = useState(false)
  const ReplyComment = () => {
    setIsMainShow((prev) => !prev)
  }
  const ReplySecondary = () => {
    setIsSecondaryShow((prev) => !prev)
  }
  return (
    <StyledComment>
      {
        listComment.map((item, idx) => (
          <>
            <div className="comment-section d-flex justify-content-start align-items-start gap-3 mt-4" key={item.id}>
              <img src={item.image ?? ProfileImg} alt="" width={50} height={50} />
              <div className="comment-all">
                <div className="specfic-comment">
                  <div className="comment-sector">
                    <TextCom color='#D4AF37' size={18} className={'fw-bold'}>{item?.name}</TextCom>
                    <TextCom color='#D4AF37' size={16} className={'mx-3'}>{item?.comment} </TextCom>
                  </div>
                  <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                    <div className="d-flex justify-content-start align-items-center gap-1">

                      <CiHeart fill='#D4AF37' size={25} />
                      <TextCom color={'#D4AF37'}>988</TextCom>
                    </div>
                    <div className="d-flex justify-content-start align-items-center gap-1 c-unset" onClick={() => ReplyComment()}>
                      <FiMessageCircle fill='#D4AF37' size={25} />
                      <TextCom color={'#D4AF37'}>188</TextCom>
                    </div>
                  </div>
                </div>
                <div className={`main-reply ${isMainShow ? 'h-100' : 'h-0'} overflow-hidden mt-3 d-flex justify-content-between align-items-center gap-2`}>
                  <textarea placeholder="Add a comment..." className="text-area"></textarea>
                  <IoIosSend fill="#D4AF37" size={30} onClick={() => ReplyComment()} />
                </div>
              </div>
            </div>
            {
              item?.childObj.map((childItem, childId) => (
                <div className="secondary-comment-section d-flex justify-content-start align-items-start gap-3 mt-4" key={childItem.child_comment_id}>
                  <div className="borderLine"></div>
                  <img src={childItem.image ?? ProfileImg} alt="" width={50} height={50} />
                  <div className="comment-all">
                    <div className="specfic-comment">
                      <div className="comment-sector">
                        <TextCom color='#D4AF37' size={18} className={'fw-bold'}>{childItem?.name}</TextCom>
                        <TextCom color='#D4AF37' size={16} className={'mx-3'}>{childItem?.comment} </TextCom>
                      </div>
                      {/* <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                    <div className="d-flex justify-content-start align-items-center gap-1">
                      <CiHeart fill='#D4AF37' size={25} />
                      <TextCom color={'#D4AF37'}>988</TextCom>
                    </div>
                    <div className="d-flex justify-content-start align-items-center gap-1 c-unset"
                      onClick={() => ReplySecondary()}
                    >
                      <FiMessageCircle fill='#D4AF37' size={25} />
                      <TextCom color={'#D4AF37'}>188</TextCom>
                    </div>
                  </div> */}
                    </div>
                    <div className={`main-reply ${isSecondaryShow ? 'h-100' : 'h-0'} overflow-hidden mt-3 d-flex justify-content-between align-items-center gap-2`}>
                      <textarea placeholder="Add a comment..." className="text-area"></textarea>
                      <IoIosSend fill="#D4AF37" size={30} onClick={() => ReplySecondary()} />
                    </div>
                  </div>
                </div>
              ))
            }
          </>
        ))

      }
    </StyledComment>
  )
}
export { CommentSection }