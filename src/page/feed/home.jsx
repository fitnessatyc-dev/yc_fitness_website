import React, { useEffect, useLayoutEffect, useRef, useState } from "react"
import { useDispatch, useSelector } from "react-redux";

import { Link, useLocation } from "react-router-dom"
import { CreatePost, Post, RightSideChatActivity } from "../../component";
import { StyledMainHome } from "../../theme";
import { LuImagePlus } from "react-icons/lu";

import { ButtonCom, CheckMediaWidth, TextCom } from "../../component";

import { acceptFriendStatus, cancelFriendStatus, createFriendReq, getMainPost, getReportCategory, getUsers, rejectFriendStatus, unfriend } from "../../store";
import WebSocketManager from "../../component/SocketController";
import { BsThreeDotsVertical } from "react-icons/bs";
import alreadyFriends from "../../../assets/already-friends.svg"
import haventSent from "../../../assets/havent-sent.svg"
import requestSent from "../../../assets/request-sent.svg"
import addFriend from "../../../assets/add-friend.svg"
import unFriend from "../../../assets/un-friend.svg"
import cancelReq from "../../../assets/cancel-req.svg"
import acceptReq from "../../../assets/accept-req.svg"
import rejectReq from "../../../assets/reject-req.svg"
import { useTheme } from "styled-components";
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
  const [apiSending,setApiSending]=useState(false)
  const [category,setCategory] = useState('home')
  const theme = useTheme()

  const usersRef = useRef(null);

  const [users, setUsers] = useState([])

  const [postsHeight, setPostsHeight] = useState(0)

  const isFirstLoad = useRef(true);

  useEffect(() => {
    location.state ? setpopup(true) : setpopup(false)
    return
  }, [location])

  const apiCalling = async (search) => {
    if (apiSending) return; // guard
    setApiSending(true)
    var obj
    if(search && search !== ''){
     obj = {
        filters: `['|','|',('partner_id.client_code','=','${search}'),('partner_id.name','=','${search}'),('caption','ilike','${search}'),('post_category','=','${category}')]`,
        offset: offset,
        limit: 10,
        order: "create_date desc"
      }
    }else{
      obj = {
        filters: `[('post_category','=','${category}')]`,
        offset: offset,
        limit: 10,
        order: "create_date desc"
      }
    }
    
    const result = await dispatch(getMainPost(obj));
    const newPosts = result.payload.data.results;
    console.log("posts list" , result)
    // filter duplicates by id
    setPostList((prev) => {
      const existingIds = new Set(prev.map((p) => p.id));
      const filtered = newPosts.filter((p) => !existingIds.has(p.id));
      return [...prev, ...filtered];
    });
    setApiSending(false)
  }
  const fetchUsers = async (search) => {
    if(search !== ''){
      var obj
    
      obj = {
          filters: `['|',('partner_id.client_code','ilike','${search}'),('name','ilike','${search}')]`,
          offset: 0,
          limit: 0,
          order: "create_date desc"
        }
      
      
      const result = await dispatch(getUsers(obj))
      console.log("users" , result)
      if(result.payload.isFullFilled){
        setUsers(result.payload.data.results)
      }
    
    }
  }
  const reportCategoryCalling = async ()=>{
    await dispatch(getReportCategory())
  }

  const reqCreateFriend = async (e,id)=>{
    e.stopPropagation();
    const obj = {
      "to_user_id": Number(id)
    }
    const res = await dispatch(createFriendReq(obj))
    fetchUsers(document.querySelector("#post-search input").value)
    console.log("cancel fri", res)
  }
  const cancelFriReq = async (e,id)=>{
    e.stopPropagation();
    const res = await dispatch(cancelFriendStatus(id))
    console.log("cancel fri", res)
    fetchUsers(document.querySelector("#post-search input").value)
  }
  const acceptFri = async (e,id)=>{
    e.stopPropagation();
    const res = await dispatch(acceptFriendStatus(id))
    console.log("cancel fri", res)
    fetchUsers(document.querySelector("#post-search input").value)
  }
  const rejectFri = async (e,id)=>{
    e.stopPropagation();
    const res = await dispatch(rejectFriendStatus(id))
    console.log("cancel fri", res)
    fetchUsers(document.querySelector("#post-search input").value)
  }
  const unfriendFun = async (e,id)=>{
    e.stopPropagation();
    const res = await dispatch(unfriend(id))
    console.log("cancel fri", res)
    fetchUsers(document.querySelector("#post-search input").value)
  }

  // refetch when category changes (reset list & offset)
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    console.log("run apicalling")
    setPostList([]);
    setOffset(0);
    apiCalling();
  }, [category]);

  // fetch more posts on offset change
  useEffect(() => {
    if (offset > 0) {
      console.log("run apicalling")
      console.log("posts list", offset)
      apiCalling();
    }
  }, [offset]);

  // when a new post is created, refresh list
  useEffect(() => {
    if (sendCreated) {
      console.log("run apicalling")
      setOffset(0);
      setPostList([]);
      apiCalling();
    }
  }, [sendCreated]);
//   console.log("Mounted Home.jsx");
// return () => console.log("Unmounted Home.jsx");
  useEffect(() => {
    console.log("run apicalling");
    apiCalling();
    fetchUsers();
    reportCategoryCalling();
  }, []);
  
  useEffect(() => {
    const button = document.querySelector("#post-search button");
    const input = document.querySelector("#post-search input");

    const handler = () => {
      const searchInput = input.value.trim();
      if (searchInput !== '') {
        usersRef.current.style.display = 'block';
        setPostsHeight(usersRef.current.offsetHeight);
      } else {
        usersRef.current.style.display = 'none';
        setPostsHeight(0);
      }
      setOffset(0);
      setPostList([]);
      console.log("run apicalling");
      apiCalling(searchInput);
      fetchUsers(searchInput);
    };

    // Click event
    button.addEventListener("click", handler);
    // Enter key event
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handler();
      }
  });

  usersRef.current.style.display = 'none';

  return () => {
    button.removeEventListener("click", handler);
    input.removeEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handler();
      }
    });
  };
}, []);



  useEffect(() => {
    const target = document.getElementById('target');
    if (!target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !apiSending && offset >= 0) {
          setOffset((prev) => prev + 10);
        }
      },
      { threshold: 1.0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [apiCalling]);
  

  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    
    
    return () => window.removeEventListener("resize", updateSize);
  }, [])

  // const FriendInfo = ({ img, name, online }) => {
  //   return (
  //     <div className="d-flex justify-content-between align-items-center mx-3 mb-3">
  //       <div className="d-flex justify-content-start align-items-center gap-3">
  //         <img src={img} alt="" />
  //         <TextCom color={theme.textColor}>{name}</TextCom>
  //       </div>
  //       <div className={`${online ? 'green' : 'red'}`}></div>
  //     </div>
  //   )
  // }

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
                <TextCom color={theme.textColor} size={22} align={'center'} className='mb-1'> What's up today?</TextCom>
              </div>
              <LuImagePlus stroke={theme.textColor} size={35} />
            </div>
            <div className="addPost " ref={usersRef}>
              <div className="d-flex align-items-center justify-content-between">
                <TextCom size={20} color={theme.textColor}>Accounts</TextCom>
                <Link to='/app/searchAll' style={{color : theme.textColor}} color={theme.textColor}>See All</Link>
              </div>
              <div className="accounts-list-container  mt-3">
                {
                  users && users.length > 0 ? 
                  users.map((user,index) => {
                    if(index <= 5){
                      return (
                        <div  className="account">
                          <Link to={`/profile/${user.id}/${user.partner_id}`}><img src={user.image_1920} className="profile" style={{objectFit : 'cover'}}/></Link>
                          <div className="d-flex mt-2 justify-content-between gap-1 px-2">
                            <Link to={`/profile/${user.id}/${user.partner_id}`} className="name">{user.name}</Link>
                            {/* {
                              user.
                            } */}
                            <div className='position-relative hover-func '>
                              
                                {user.friend_req_status==='requesting' &&
              
                                  <>
                                  <img src={requestSent} width={25} height={25} />
                                  <div className="comment-func-block">
                                    <div className="d-flex align-items-center gap-2">
                                      <img src={cancelReq} width={25} height={25} />
                                      <TextCom size={16} color={'black'} onClick={(e)=>cancelFriReq(e,user.friend_request_id)}>Cancel Request</TextCom>
                                    </div>
                                  </div>
                                  </>
                                  
                                }
                                {
                                  user.friend_req_status==='done' && user.friend_status === "friend" &&
                                  
                                  <>
                                  
                                  <img src={alreadyFriends} width={25} height={25} />
                                  <div className="comment-func-block">
                                    <div className="d-flex align-items-center gap-2">
                                      <img src={unFriend} width={25} height={25} />
                                      <TextCom size={16} color={'black'} onClick={(e)=>unfriendFun(e,user.friend_request_id)}>UnFriend</TextCom>
                                    </div>
                                  </div>
                                  </>

                                }
                                {
                                  user.friend_status==='none' && (!user.friend_req_status || user.friend_req_status === "reject") &&
                                
                                  <>
                                  
                                  <img src={haventSent} width={25} height={25} />
                                  <div className="comment-func-block">
                                    <div className="d-flex align-items-center gap-2">
                                      <img src={addFriend} width={25} height={25} />
                                      <TextCom size={16} color={'black'} onClick={(e)=>reqCreateFriend(e,user.id)}>Add Friend</TextCom>
                                    </div>
                                  </div>
                                  </>

                                }
                                {
                                  user.friend_req_status==='draft' && 
                                
                                  <>
                                  <BsThreeDotsVertical fill='black' size={20} />
                                  <div className="comment-func-block">
                                    <div className="d-flex align-items-center gap-2">
                                      <img src={acceptReq} width={25} height={25} />
                                      <TextCom size={16} color={'black'} onClick={(e)=>acceptFri(e,user.friend_request_id)}>Accept</TextCom>
                                    </div>
                                    <div className="d-flex align-items-center gap-2">
                                      <img src={rejectReq} width={25} height={25} />
                                      <TextCom size={16} color={'black'} onClick={(e)=>rejectFri(e,user.friend_request_id)}>Reject</TextCom>
                                    </div>
                                  </div>
                                  </>

                                }
                            </div>
                          </div>
                        </div>
                      )
                    }
                    
                  })
                  :
                  <TextCom size={20} color={theme.textColor} style={{whiteSpace : "nowrap"}}>No Accounts Found!</TextCom>
                }
                  
                  
              </div>
            </div>
            <div className="Post scrollable" style={{ height: `${Number(dimensions) - `${CheckMediaWidth() ? 140 + postsHeight : 170 + postsHeight}`}px` }}>
              {
                popup &&
                <div className="alert alert-warning alert-dismissible fade show" role="alert">
                  <strong>{location?.state?.message || 'Welcome'}</strong>
                  <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={() => setpopup((prev) => !prev)} />
                </div>
              }
              {
                postList && postList.length > 0 ? postList.map((item, idx) => (
                  <Post item={item} sharepost={item?.share_post_id?.id !== null ? true : false} loggedPartnerID={userData.partner_id} sendCreated={setSendCreated} apiCalling={apiCalling} setOffset={setOffset} setPostList={setPostList} setCategory={setCategory}/>
                )) :
                <TextCom color={theme.textColor} size={22} align={'center'} className='mb-1'>No Posts Found!!</TextCom>
              }

              <div className="d-flex justify-content-center align-items-center w-100" >
              <div class="loader" />
              </div>
              {postList.length > 0 && (
                <div className="target" id="target">
                  <TextCom color={theme.textColor} size={22}></TextCom>
                </div>
              )}
              
            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity changeCategory={setCategory}/>
          </div>
        </div>
      </div>
      <CreatePost modal={createPost} setModal={setCreatePost} setSendCreated={setSendCreated} apiCalling={apiCalling} setOffset={setOffset} setPostList={setPostList} />

  
    </StyledMainHome>
  )
}
export { FeedHome }