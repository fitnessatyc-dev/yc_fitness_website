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
import GymVideo from '../../../assets/gymvideo.mp4'
import { useLayoutEffect, useMemo, useState } from "react";
import { useDispatch } from "react-redux";
import { commentList, createRemoveReact, getMainPost, mainCommentCreate } from "../../store";

const PostDetail = () => {
  const dispatch = useDispatch();
  const { postID } = useParams()
  const [postInfo, setPostInfo] = useState([])
  const [reacted, isReacted] = useState(false)
  const [commentText, sentCommentText] = useState('')
  const [reactCount, setReactCount] = useState(0);
  const [listComment, setListComment] = useState([])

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
    console.log('commentList', resultObj)
  }
  useLayoutEffect(() => {
    CallListComment()
  }, [])
  useLayoutEffect(() => {
    ApiCall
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
    const obj = {
      name: commentText,
      mentioned_users: "",
      social_post_id: Number(postID)
    }
    const res = await dispatch(mainCommentCreate(obj))
    sentCommentText('')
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
                  <TextCom color={'#D4AF37'} size={20}>{postInfo.partner_id?.name}</TextCom>
                  {/* <GiCutDiamond fill="#b9f2ff " /> */}
                </div>
                <TextCom color={'#D4AF37'} size={16}>{postInfo.create_date}</TextCom>
                <br />
                <TextCom color={'#D4AF37'} size={16}>{postInfo.caption}</TextCom>
              </div>
            </div>
            {/* <BsThreeDotsVertical fill='#D4AF37' size={25} /> */}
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
                <IoIosHeart fill={reacted ? 'red' : 'transparent'} stroke={reacted ? 'transparent' : '#D4AF37'} strokeWidth='30px' size={25} onClick={() => CreateRemoveReact()} />
                {/* <CiHeart fill='#D4AF37' size={25} /> */}
                <TextCom color={'#D4AF37'}>{reactCount}</TextCom>
              </div>
              {/* <Link to={`/post/post-detail/${1}`} className="d-flex justify-content-start align-items-center gap-1 c-unset"> */}
              <FiMessageCircle fill='#D4AF37' size={25} />
              <TextCom color={'#D4AF37'}>{postInfo.comment_count}</TextCom>
              {/* </Link> */}
              <div className="d-flex justify-content-start align-items-center gap-1">
                <RiShareForwardLine fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>{postInfo.share_count}</TextCom>
              </div>
            </div>
            <div>
              <div className="d-flex justify-content-start align-items-center gap-1">
                <FaRegEye fill='#D4AF37' size={25} />
                <TextCom color={'#D4AF37'}>{postInfo.view_count}</TextCom>
              </div>
            </div>
          </div>
        </div>
        <div className="add-comment">
          <div className="d-flex justify-content-between align-items-center gap-2">
            <textarea placeholder="Add a comment..." className="text-area" value={commentText} onChange={(e) => sentCommentText(e.target.value)} />
            <IoIosSend fill="#D4AF37" size={30} onClick={() => sendComment()} />
          </div>

          <CommentSection listComment={listComment} callList={CallListComment} />
        </div>
      </div>
    </StyledPostDetail>
  )
}
export { PostDetail }