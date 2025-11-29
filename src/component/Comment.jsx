import { useEffect, useState } from "react";
import { TextCom } from "./TextCom"
import { CiHeart } from "react-icons/ci";
import { FiMessageCircle } from "react-icons/fi";
import ProfileImg from '../../assets/profileimg.svg'
import { StyledComment } from "../theme";
import { IoIosHeart, IoIosSend } from "react-icons/io";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useDispatch, useSelector } from "react-redux";
import { createRemoveReact, deleteShopComment, getCheckFriendList, reactedList, subCommentCreate, updateShopComment } from "../store";
import { TiTick } from "react-icons/ti";
import { RxCross2 } from 'react-icons/rx'
import { Mention, MentionsInput } from 'react-mentions';
import PureModal from 'react-pure-modal';
import { useNavigate } from "react-router-dom";
import { useTheme } from "styled-components";

const CommentSection = ({ listComment, callList, type }) => {
  
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.user_data);
  const [isMainShow, setIsMainShow] = useState("")
  const [isSecondaryShow, setIsSecondaryShow] = useState("")
  const [editText, setEditText] = useState('')
  const [editPlainText, setEditPlainText] = useState('')
  const [isEditShow, setEditShow] = useState([])
  const [mentionedUser, setMentionedUsers] = useState('')
  const [autoMentionedUser, setAutoMentionedUser] = useState('')
  const [friendList,setFriendList] = useState([])
  const [reactListModal, setReactListModal] = useState(false)
  const [reactList, setReactList] = useState([])
  const navigate = useNavigate();
  // const [reacted, isReacted] = useState(false)
  // const userData = useSelector((state) => state.auth.user_data);
  const theme = useTheme();

  
  const users = [
		{
			id: '1',
			display: 'Isaac Newton',
		},
		{
			id: '2',
			display: 'Sam Victor',
		},
		{
			id: '3',
			display: 'emmanuel@nobody.com',
		},
	];

  const friendListFunc = async ()=>{
    const res = await dispatch(getCheckFriendList(userData.id))
    // console.log("mention", res.payload.isFullFilled)
    if(res.payload.isFullFilled){
      const friends = res.payload.data.results.map(item => ({
        id: item.id.toString(),
        display: item.name
      }));
      console.log("mention", friends)
      setFriendList(friends)
    }
  }

  useEffect(() => {
    friendListFunc()
  } ,[])

  const EditText = (index, text) => {
    setEditText(text)
    const updatedVisibility = [...isEditShow];
    updatedVisibility[index] = !updatedVisibility[index];
    setEditShow(updatedVisibility);
  }


  const ReplyCommentPopup = (index, text) => {
    // const updatedVisibility = [...isMainShow];
    // updatedVisibility[index] = !updatedVisibility[index];
    setIsSecondaryShow("")
    setIsMainShow(index);
    setEditText(`@${text} `)
    setAutoMentionedUser(`@${text}`)
  }
  
  const ReplySecondary = (pIndex, text) => {
    // const updatedVisibility = [...isSecondaryShow];
    // updatedVisibility[pIndex] = !updatedVisibility[pIndex];
    setIsMainShow("")
    setIsSecondaryShow(pIndex);
    setEditText(`@${text} `)
    setAutoMentionedUser(`@${text}`)
  }
  const ReplyComment = async (id, index, from) => {
    const obj = {
      name: editPlainText,
      mentioned_users: mentionedUser,
      parent_command_id: id
    }
    console.log("mention", obj)
    const result = await dispatch(subCommentCreate(obj))
    callList()
    // from == 'child' ? ReplySecondary(index) : ReplyCommentPopup(index, '')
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

  const CreateRemoveReact = async (e,id) => {
    const obj = {
      react_id: 1,
      comment_id: Number(id),
      type: "comment"
    }
    const res = await dispatch(createRemoveReact(obj))
    console.log(e.target.fill)
    if (res.payload?.data) {
      // setReactCount(reactCount + 1)
      e.target.style.fill = 'red';
      e.target.style.stroke = 'transparent';
    } else{
      e.target.style.fill = 'transparent';
      e.target.style.stroke = theme.textColor;
    }

    callList()

    // }
    // isReacted((prev) => !prev);
    // setisReacted((prev) => !prev);
  }

  const onShowReactList = async (id) => {
    setReactList([])
    const obj = {
      filters: `[('comment_id','=',${id})]`
    }

    try {
      const res = await dispatch(reactedList(obj))
      console.log(res.payload.data.results)
      if(res.payload.isFullFilled){
        if(res.payload.data.count > 0){
          setReactList(res.payload.data.results)
          setReactListModal(true)
        }
      }
    } catch (error) {
      console.log(error)
    }
  }

  return (
    <StyledComment>
      {
        listComment && listComment.map((item, idx) => (
          <>
            <div className="comment-section d-flex justify-content-start align-items-start gap-3 mt-4" key={item.id}>
              <img src={item?.partner_id?.image_1920} alt="" width={50} height={50} />
              <div className="comment-all position-relative  w-100">
                <div className="specfic-comment">
                  <div className="comment-sector">
                    <TextCom color={theme.textColor} size={18} className={'fw-bold'}>{item?.partner_id?.name}</TextCom>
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
                        <TextCom color={theme.textColor} size={16} className={'mx-3'}>{item?.name} </TextCom>
                    }
                  </div>
                  <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                    <div className="d-flex justify-content-start align-items-center gap-1 c-unset">
                        <IoIosHeart style={{cursor : "pointer"}} fill={item.is_react ? 'red' : 'transparent'} stroke={item.is_react ? 'transparent' : theme.textColor} strokeWidth='30px' size={25} onClick={(e) => CreateRemoveReact(e,item.id)}/>
                        <TextCom color={theme.textColor} onClick={() => onShowReactList(item.id)}>{item.react_count}</TextCom>
                      </div>
                    <div className="d-flex justify-content-start align-items-center gap-1 c-unset">
                      <FiMessageCircle fill={theme.textColor} size={25} onClick={() => ReplyCommentPopup(idx,item?.partner_id?.name)} />
                      <TextCom color={theme.textColor}>{item.child_comment_count ?? 0}</TextCom>
                    </div>
                    
                  </div>
                  {
                    userData.partner_id === item.partner_id.id &&
                    <div className="position-absolute right-0 hover-func" style={{ top: '10px' }}>
                      <BsThreeDotsVertical fill={theme.textColor} size={25} />
                      <div className="comment-func-block">
                        <TextCom size={16} className={'fw-bold'} onClick={() => EditText(idx, item?.name)}>Edit</TextCom>
                        <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => deleteComment(item.id)}>Delete </TextCom>
                      </div>
                    </div>
                  }

                </div>
                {
                  isMainShow === idx && <div className={`main-reply mt-3 d-flex justify-content-between align-items-center gap-2`}>
                    <textarea placeholder="Add a comment..." value={editPlainText} onChange={(e) => setEditPlainText(e.target.value)} className="text-area"></textarea>
                  {/* <MentionsInput placeholder="Add a Comment..." value={editText} onChange={(event, newValue, newPlainTextValue, mentions) => {
                    setEditText(event.target.value)
                    setEditPlainText(newPlainTextValue)
                    let mentioned_users = [autoMentionedUser]
                    if(mentions && mentions.length > 0){
                      mentioned_users = [...mentioned_users,...mentions.map(mention => mention.display)];
                      mentioned_users = [...new Set(mentioned_users)]
                    }
                    setMentionedUsers(mentioned_users)
                    
                    }} className="text-area">
                    <Mention data={friendList} markup='@[__display__](__id__)' appendSpaceOnAdd = 'true' displayTransform={(id, display) => {return `@${display}`}} onAdd={(id, display, startPos, endPos) => {
                      // console.log(id)
                  }}/>
                  </MentionsInput> */}
                  <IoIosSend fill={theme.textColor} size={30} onClick={() => ReplyComment(item.id, idx, 'main')} />
                </div>
                }
                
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
                        <BsThreeDotsVertical fill={theme.textColor} size={25} />
                        <div className="comment-func-block">
                          <TextCom size={16} className={'fw-bold'} >Edit</TextCom>
                          <TextCom color='#e83333' size={16} className={'fw-bold'} onClick={() => deleteComment(childItem.id)}>Delete </TextCom>
                        </div>
                      </div>
                    }
                    <div className="specfic-comment">
                      <div className="comment-sector">
                        <TextCom color={theme.textColor} size={18} className={'fw-bold'}>{childItem?.partner_id.name}</TextCom>
                        <TextCom color={theme.textColor} size={16} className={'mx-3'}>{childItem?.name} </TextCom>
                      </div>
                      <div className="function-comment d-flex justify-content-start align-items-start gap-3">
                        <div className="d-flex justify-content-start align-items-center gap-1 c-unset">
                          <IoIosHeart style={{cursor : "pointer"}} fill={childItem?.is_react ? 'red' : 'transparent'} stroke={childItem?.is_react ? 'transparent' : theme.textColor} strokeWidth='30px' size={25} onClick={(e) => CreateRemoveReact(e,childItem?.id)}/>
                          <TextCom color={theme.textColor} onClick={() => onShowReactList(childItem?.id)}>{childItem?.react_count}</TextCom>
                        </div>
                        <div className="d-flex justify-content-start align-items-center gap-1 c-unset"
                          onClick={() => ReplySecondary(childItem.id, childItem?.partner_id.name)}>

                          <FiMessageCircle fill={theme.textColor} size={25} />
                        </div>
                      </div>
                    </div>
                    {
                      isSecondaryShow === childItem.id &&
                      <div className={`main-reply mt-3 d-flex justify-content-between align-items-center gap-2`}>
                        <textarea placeholder="Add a comment..." value={editText} onChange={(e) => setEditText(e.target.value)} className="text-area"></textarea>
                        {/* <MentionsInput placeholder="Add a Comment..." value={editText} onChange={(event, newValue, newPlainTextValue, mentions) => {
                          setEditText(event.target.value)
                          setEditPlainText(newPlainTextValue)
                          let mentioned_users = [autoMentionedUser]
                          if(mentions && mentions.length > 0){
                            mentioned_users = [...mentioned_users,...mentions.map(mention => mention.display)];
                            mentioned_users = [...new Set(mentioned_users)]
                          }
                          setMentionedUsers(mentioned_users)
                          console.log("mention", mentions)
                          }} className="text-area">
                          <Mention data={friendList} markup='@[__display__](__id__)' appendSpaceOnAdd = 'true' displayTransform={(id, display) => {return `@${display}`}} onAdd={(id, display, startPos, endPos) => {
                      
                        }}/>
                        </MentionsInput> */}
                        <IoIosSend fill={theme.textColor} size={30} onClick={() => ReplyComment(item.id, childItem.id, 'child')} />
                      </div>
                    }
                  </div>
                </div>
              ))
            }
          </>
        ))

      }
      <PureModal
        replace={true}
        isOpen={reactListModal}
        scrollable={true}
        onClose={() => {
          setReactListModal(false);
          return true;
        }}
      >

        <div className="modalForm">

          <div className='cursor-pointer'>
            <TextCom as='h2' size='40px'>Reactions</TextCom>
            <br />
            {
              reactList && reactList.length > 0 && 
              <div>
                {
                  reactList.map((item, index) => {
                    return <div onClick={()=> navigate(`/profile/${item.create_uid.id}/${item.partner_id.id}`)} className='d-flex justify-content-start align-items-center gap-3 mb-3'>
                      <img src={item.create_uid.image_1920} width={50} height={50} style={{borderRadius:'50%', objectFit:'cover'}} key={index} alt="" />
                      <TextCom>{item.create_uid.name}</TextCom>
                     
                      <br />
                    </div>
                  })
                }

              </div>
              
            }
          </div>
        </div>
      </PureModal>
    </StyledComment>
  )
}
export { CommentSection }