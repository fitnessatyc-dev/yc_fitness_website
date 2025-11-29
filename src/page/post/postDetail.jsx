import { useParams } from "react-router-dom"
import { IoIosSend } from "react-icons/io";
import { Carousel } from 'react-responsive-carousel';
// import { Carousel } from 'react-carousel-minimal';
import { Link, useNavigate } from "react-router-dom"
import { CiHeart } from "react-icons/ci";
import { IoIosHeart } from "react-icons/io";

import { BsThreeDotsVertical } from "react-icons/bs";
import { FiMessageCircle } from "react-icons/fi";
import { GiCutDiamond } from 'react-icons/gi'
import { RiShareForwardLine } from "react-icons/ri";
import { FaRegEye } from "react-icons/fa";
import { StyledPost, StyledPostDetail } from "../../theme"
import { CommentSection, TextCom } from "../../component";
import ProfileImg from '../../../assets/profileimg.svg'
import Motorcycle from '../../../assets/motorcycle.svg'
import paris from '../../../assets/paris.jpeg'
import ycbanner from '../../../assets/ycbanner.jpeg'
import { useLayoutEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { commentList, createRemoveReact, getCheckFriendList, getMainPost, mainCommentCreate } from "../../store";
import { Mention, MentionsInput } from 'react-mentions';
import { useTheme } from "styled-components";

const TextWithToggle = ({ text, maxLength = 100 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const theme = useTheme()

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
      <TextCom size={18} color={theme.textColor}>{renderText()}</TextCom>
      {text?.length > maxLength && (
        <div className="d-flex align-items-center justify-content-end">
        <button onClick={toggleExpand} style={{backgroundColor : "transparent", border : 'none', color : theme.textColor}}>
          {isExpanded ? 'See Less' : 'See More'}
        </button>
        </div>
      )}
    </div>
  );
};

const PostDetail = () => {
  const dispatch = useDispatch();
  const { postID } = useParams()
  const [postInfo, setPostInfo] = useState([])
  const [reacted, isReacted] = useState(false)
  const [commentText, sentCommentText] = useState('')
  const [commentPlainText, sentCommentPlainText] = useState('')
  const [reactCount, setReactCount] = useState(0);
  const [listComment, setListComment] = useState([])
  const [mentionedUser, setMentionedUsers] = useState('')
  const [friendList,setFriendList] = useState([])
  const userData = useSelector((state) => state.auth.user_data);
  const theme = useTheme()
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
    {
			id: '4',
			display: 'emmanuel@nobody.com',
		},
    {
			id: '5',
			display: 'emmanuel@nobody.com',
		},
    {
			id: '6',
			display: 'emmanuel@nobody.com',
		},
    {
			id: '7',
			display: 'emmanuel@nobody.com',
		},
	];

  const ApiCall = useMemo(async () => {
    const obj = {
      filters: `[('id','=',${postID})]`
    }
    const result = await dispatch(getMainPost(obj))
    setPostInfo(result.payload.data.results[0])
    setReactCount(result.payload.data.results[0].react_count)
    isReacted(result.payload.data.results[0].is_react === null ? false : true)
  }, [])
  const CallListComment = async () => {
    const obj = {
      filters: `[('social_post_id','=',${postID})]`
    }
    const result = await dispatch(commentList(obj))
    let resultObj = []
    const data = result.payload?.data?.results;
    setListComment(data)
    console.log('commentList', result)
  }
  useLayoutEffect(() => {
    CallListComment()
  }, [])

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
  useLayoutEffect(() => {
    ApiCall
    friendListFunc()
  }, [])
  const CreateRemoveReact = async () => {
    const obj = {
      react_id: 1,
      social_post_id: Number(postID),
      type: "social"
    }
    const res = await dispatch(createRemoveReact(obj))
    if (res.payload?.data) {
      setReactCount(reactCount + 1)
    } else {
      setReactCount(reactCount - 1)

    }
    isReacted((prev) => !prev);
    // setisReacted((prev) => !prev);
  }
  const sendComment = async () => {
    // let mentioned_users = ""
    // if(mentionedUser && mentionedUser.length > 0){
    //   mentioned_users =  mentionedUser.map(mention => mention.display).join(',');
    // }
    const obj = {
      name: commentPlainText,
      mentioned_users: mentionedUser,
      social_post_id: Number(postID)
    }
    console.log('mention', obj)
    const res = await dispatch(mainCommentCreate(obj))
    sentCommentText('')
    sentCommentPlainText('')
    CallListComment()
  }
  console.log('postInfo', postInfo)
  return (
    <StyledPostDetail>
      <div className="post-detail">
        <div className="post">
          <div className='d-flex justify-content-between align-items-center gap-2 mb-2'>
            <div className='d-flex justify-content-start align-items-start gap-2'>
              <img src={postInfo.partner_id?.image_1920} alt="" width={50} height={50} />
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <div className="d-flex justify-content-start align-items-center gap-1">
                  <TextCom color={theme.textColor} size={20}>{postInfo.partner_id?.name}</TextCom>
                  {/* <GiCutDiamond fill="#b9f2ff " /> */}
                </div>
                <TextCom color={theme.textColor} size={16}>{postInfo.create_date}</TextCom>
                <br />
                
                <TextWithToggle text={postInfo.caption ? postInfo.caption : ''} maxLength={100} />
              </div>
            </div>
          
          </div>
          <br />
          <Carousel
            emulateTouch={false}
            dynamicHeight={false}
            showIndicators={false}
            showThumbs={false}
            infiniteLoop={true}
          // renderItem={customeRenderItem}
          >
            {
              postInfo.share_post_id?.id === null ?
                postInfo.media_line?.length > 0 && postInfo.media_line.map((img, idx) => (

                  img?.image !== null ?
                    <div className='my-slide image-container' style={{ height: '600px' }}>
                      <img src={img?.image} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    :
                    <div className='image-container' style={{ height: '600px' }}>
                      <div className="d-flex justify-content-center align-items-center h-100">
                        <video src={img?.video} controls width={'100%'}></video>
                      </div>
                    </div>
                ))
                :
                postInfo.share_post_id?.media_line.length > 0 && postInfo.share_post_id?.media_line.map((img, idx) => (
                  img.image !== null ?
                    <div className='my-slide image-container' style={{ height: '600px' }}>
                      <img src={img?.image} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </div>
                    :
                    <div className='image-container' style={{ height: '600px' }}>
                      <div className="d-flex justify-content-center align-items-center h-100">
                        <video src={img?.video} controls width={'100%'}></video>
                      </div>
                    </div>
                ))
            }

          </Carousel>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className='d-flex justify-content-start align-items-center gap-3'>
              <div className="d-flex justify-content-start align-items-center gap-1">
                <IoIosHeart fill={reacted ? 'red' : 'transparent'} stroke={reacted ? 'transparent' : theme.textColor} strokeWidth='30px' size={25} onClick={() => CreateRemoveReact()} />
                
                <TextCom color={theme.textColor}>{reactCount}</TextCom>
              </div>
              {/* <Link to={`/post/post-detail/${1}`} className="d-flex justify-content-start align-items-center gap-1 c-unset"> */}
              <FiMessageCircle fill={theme.textColor} size={25} />
              <TextCom color={theme.textColor}>{postInfo.comment_count}</TextCom>
              {/* </Link> */}
              <div className="d-flex justify-content-start align-items-center gap-1">
                <RiShareForwardLine fill={theme.textColor} size={25} />
                <TextCom color={theme.textColor}>{postInfo.share_count}</TextCom>
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-start align-items-center gap-1">
                <FaRegEye fill={theme.textColor} size={25} />
                <TextCom color={theme.textColor}>{postInfo.view_count}</TextCom>
              </div>
            </div>
          </div>
        </div>
        <div className="add-comment">
          <div className="d-flex justify-content-between align-items-center gap-2">
            <MentionsInput placeholder="Add a comment..." value = {commentText} className="text-area" onChange={(event, newValue, newPlainTextValue, mentions) => {
              sentCommentText(event.target.value)
              sentCommentPlainText(newPlainTextValue)
              let mentioned_users = []
              if(mentions && mentions.length > 0){
                mentioned_users = mentions.map(mention => mention.id)
                mentioned_users = [...new Set(mentioned_users)]
              }
              console.log("mention", mentions)
              setMentionedUsers(mentioned_users)
              }} >
              <Mention data={friendList} markup='@[__display__](__id__)' appendSpaceOnAdd = 'true' displayTransform={(id, display) => {return `@${display}`}} onAdd={(id, display, startPos, endPos) => {
                // console.log(id)
              }}/>
            </MentionsInput>
            <IoIosSend fill={theme.textColor} size={30} onClick={() => sendComment()} />
          </div>

          <CommentSection listComment={listComment} callList={CallListComment} />
        </div>
      </div>
    </StyledPostDetail>
  )
}
export { PostDetail }