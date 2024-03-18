import React, { useEffect, useLayoutEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom"
import { CreatePost, Post, RightSideChatActivity } from "../../component";
import { StyledMainHome } from "../../theme";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaCarRear } from "react-icons/fa6";
import { IoMusicalNotes } from "react-icons/io5";
import { LuImagePlus } from "react-icons/lu";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { ButtonCom, CheckMediaWidth, TextCom } from "../../component";
import AungAung from '../../../assets/aungaung.svg'
import { BiRightArrowAlt } from "react-icons/bi";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import ProfileImg from '../../../assets/profileimg.svg'
import { getMainPost, getReportCategory } from "../../store";

const FeedHome = () => {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.user_data);
  const [dimensions, setDimensions] = useState(0);
  const location = useLocation()
  const [popup, setpopup] = useState(false)
  const [createPost, setCreatePost] = useState(false)
  const [sendCreated, setSendCreated] = useState(false);
  const [postList, setPostList] = useState([])
  const [offset,setOffset] = useState(0)
  const [category,setCategory] = useState('home')
  useEffect(() => {
    location.state ? setpopup(true) : setpopup(false)
    return
  }, [location])

  const apiCalling = async () => {
    const obj = {
      filters: `[('post_category','=','${category}')]`,
      offset: 0,
      limit: 10,
      order: "create_date desc"
    }
    const result = await dispatch(getMainPost(obj))
    console.log('result api calling', result)
    setPostList(result.payload.data.results)
  }
  const reportCategoryCalling = async ()=>{
    await dispatch(getReportCategory())
  }
  useEffect(() => {
    apiCalling()
  }, [sendCreated,category])
  useEffect(() => {
    apiCalling()
    reportCategoryCalling()
    // offsetChange()
  }, [])

  // useEffect(()=>{
  //   apiCalling()
  //   offsetChange()

  // },[offset])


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
    <StyledMainHome>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="cursor-pointer d-flex justify-content-between align-items-center gap-2 addPost" onClick={() => setCreatePost(true)}>
              <div className="rounded-circle overflow-hidden" style={{ width: '75px' }}>
                <img src={userData?.image_1920} alt="" width={75} height={75} />
              </div>
              <div className="custom-borderbottom">
                <TextCom color={'#D4AF37'} size={22} align={'center'} className='mb-1'> What's up today?</TextCom>
              </div>
              <LuImagePlus stroke="#D4AF37" size={35} />
            </div>
            <div className="Post" style={{ height: `${Number(dimensions) - `${CheckMediaWidth() ? 140 : 170}`}px` }}>
              {
                popup &&
                <div className="alert alert-warning alert-dismissible fade show" role="alert">
                  <strong>{location?.state?.message || 'hello'}</strong>
                  <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setpopup((prev) => !prev)} />
                </div>
              }
              {
                postList.map((item, idx) => (
                  <Post item={item} sharepost={item.share_post_id.id !== null ? true : false} loggedPartnerID={userData.partner_id} sendCreated={setSendCreated} />

                ))
              }

              {/* <Post />
              <Post />
              <Post sharepost /> */}
            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity changeCategory={setCategory}/>
          </div>
        </div>
      </div>
      <CreatePost modal={createPost} setModal={setCreatePost} setSendCreated={setSendCreated} />

      {/* {location.state.message} */}
    </StyledMainHome>
  )
}
export { FeedHome }