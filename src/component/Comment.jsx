import { useState } from "react";
import { TextCom } from "./TextCom"
import { CiHeart } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import ProfileImg from '../../assets/profileimg.svg'
import { StyledComment } from "../theme";
import { IoIosSend } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { deleteShopComment, subCommentCreate, updateShopComment } from "../store";
import { TiTick } from "react-icons/ti";
import { RxCross2 } from 'react-icons/rx'

const CommentSection = ({ listComment, callList }) => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.user_data);
  const [isMainShow, setIsMainShow] = useState([])
  const [isSecondaryShow, setIsSecondaryShow] = useState([])
  const [editText, setEditText] = useState('')
  const [isEditShow, setEditShow] = useState([])

  const EditText = (index, text) => {
    setEditText(text)
    const updatedVisibility = [...isEditShow];
    updatedVisibility[index] = !updatedVisibility[index];
    setEditShow(updatedVisibility);
  }


  const ReplyCommentPopup = (index, text) => {
    const updatedVisibility = [...isMainShow];
    updatedVisibility[index] = !updatedVisibility[index];
    setIsMainShow(updatedVisibility);
    setEditText(text)
  }
  const ReplySecondary = (pIndex) => {
    const updatedVisibility = [...isSecondaryShow];
    updatedVisibility[pIndex] = !updatedVisibility[pIndex];
    setIsSecondaryShow(updatedVisibility);
  }
  const ReplyComment = async (id, index, from) => {
    const obj = {
      name: editText,
      mentioned_users: '',
      parent_command_id: id
    }
    const result = await dispatch(subCommentCreate(obj))
    callList()
    from == 'child' ? ReplySecondary(index) : ReplyCommentPopup(index, '')
  }

  const deleteComment = async (id) => {
    await dispatch(deleteShopComment(id))
    callList()
  }
  const sendEditText = async (shopPostID, idx) => {
    const obj = {
      shopPostID,
      mentioned_users: '',
      name: editText
    }
    const result = await dispatch(updateShopComment(obj))
    EditText(idx, '')
    callList()
  }

  return (
    <StyledComment>
      {
        listComment && listComment.map((item, idx) => (
          <>
            <div className="comment-section d-flex justify-content-start align-items-start gap-3 mt-4" key={item.id}>
              <img src={item?.partner_id?.image_1920 ?? ProfileImg} alt="" width={50} height={50} />
              <div className="comment-all position-relative  w-100">
                <div className="specfic-comment">
                  <div className="comment-sector">
                    <TextCom color='#D4AF37' size={18} className={'fw-bold'}>{item?.partner_id?.name}</TextCom>
                    {
                      isEditShow[idx] ?
                        <>
                          <textarea placeholder="Edit Comment" value={editText} onChange={(e) => setEditText(e.target.value)} className="text-area" />
                          <div className="d-flex justify-content-end align-items-center gap-2">
                            <div className="bg-chg" onClick={() => EditText(idx, '')}>
                              <RxCross2 size={30} className="" />
                            </div>
                            <div className="bg-chg" onClick={() => sendEditText(item.id, idx)}>
                              <TiTick size={30} className="" />
                            </div>
                          </div>
                        </>
                        :
                        <TextCom color='#D4AF37' size={16} className={'mx-3'}>{item?.name} </TextCom>
                    }
                  </div>
                  <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                    <div className="d-flex justify-content-start align-items-center gap-1 c-unset">
                      <FiMessageCircle fill='#D4AF37' size={25} onClick={() => ReplyCommentPopup(idx)} />
                      <TextCom color={'#D4AF37'}>{item.child_comment_count ?? 0}</TextCom>
                    </div>
                  </div>
                  {
                    userData.partner_id === item.partner_id.id &&
                    <div className="position-absolute right-0 hover-func" style={{ top: '10px' }}>
                      <BsThreeDotsVertical fill='#D4AF37' size={25} />
                      <div className="comment-func-block">
                        <TextCom size={16} className={'fw-bold'} onClick={() => EditText(idx, item?.name)}>Edit</TextCom>
                        <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => deleteComment(item.id)}>Delete </TextCom>
                      </div>
                    </div>
                  }

                </div>
                <div className={`main-reply ${isMainShow[idx] ? 'h-100' : 'h-0'} overflow-hidden mt-3 d-flex justify-content-between align-items-center gap-2`}>
                  <textarea placeholder="Add a Comment..." value={editText} onChange={(e) => setEditText(e.target.value)} className="text-area" />
                  <IoIosSend fill="#D4AF37" size={30} onClick={() => ReplyComment(item.id, idx, 'main')} />
                </div>
              </div>
            </div>
            {
              item?.child_comment_line && item.child_comment_line.map((childItem, childId) => (
                <div className="secondary-comment-section d-flex justify-content-start align-items-start gap-3 mt-4" key={childItem.child_comment_id}>

                  <div className="borderLine"></div>
                  <img src={childItem.partner_id.image_1920 ?? ProfileImg} alt="" width={50} height={50} />
                  <div className="comment-all position-relative  w-100">
                    {
                      userData.partner_id === childItem.partner_id.id &&
                      <div className="position-absolute right-0 hover-func" style={{ top: '10px' }}>
                        <BsThreeDotsVertical fill='#D4AF37' size={25} />
                        <div className="comment-func-block">
                          <TextCom size={16} className={'fw-bold'}>Edit</TextCom>
                          <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => deleteComment(childItem.id)}>Delete </TextCom>
                        </div>
                      </div>
                    }
                    <div className="specfic-comment">
                      <div className="comment-sector">
                        <TextCom color='#D4AF37' size={18} className={'fw-bold'}>{childItem?.partner_id.name}</TextCom>
                        <TextCom color='#D4AF37' size={16} className={'mx-3'}>{childItem?.name} </TextCom>
                      </div>
                      <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                        <div className="d-flex justify-content-start align-items-center gap-1 c-unset"
                          onClick={() => ReplySecondary(childItem.id)}>

                          <FiMessageCircle fill='#D4AF37' size={25} />
                        </div>
                      </div>
                    </div>
                    {
                      isSecondaryShow[childItem.id] &&
                      <div className={`main-reply  overflow-hidden mt-3 d-flex justify-content-between align-items-center gap-2`}>
                        <textarea placeholder="Add a comment..." value={editText} onChange={(e) => setEditText(e.target.value)} className="text-area"></textarea>
                        <IoIosSend fill="#D4AF37" size={30} onClick={() => ReplyComment(item.id, childItem.id, 'child')} />
                      </div>
                    }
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