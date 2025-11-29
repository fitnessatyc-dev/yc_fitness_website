import React, { useEffect, useLayoutEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux";

import { Link, useLocation } from "react-router-dom"
import { CreatePost, Post, RightSideChatActivity } from "../../component";
import { StyledMainHome } from "../../theme";

import { LuImagePlus } from "react-icons/lu";

import { ButtonCom, CheckMediaWidth, TextCom } from "../../component";
import { getMainPost, getReportCategory } from "../../store";
import WebSocketManager from "../../component/SocketController";
import { AiOutlineSearch } from "react-icons/ai";
import { BsThreeDotsVertical } from "react-icons/bs";
import { useTheme } from "styled-components";
const Search = () => {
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
  // const webSocketManager = WebSocketManager()

  const theme = useTheme();

  useEffect(() => {
    location.state ? setpopup(true) : setpopup(false)
    return
  }, [location])

  const apiCalling = async (search) => {
    setApiSending(true)
    var obj
    if(search && search !== ''){
     obj = {
        filters: `['|','|',('partner_id.client_code','=','${search}'),('partner_id.name','=','${search}'),('caption','ilike','${search}'),('post_category','=','${category}')]`,
        offset: offset,
        limit: offset+10,
        order: "create_date desc"
      }
    }else{
      obj = {
        filters: `[('post_category','=','${category}')]`,
        offset: offset,
        limit: offset+10,
        order: "create_date desc"
      }
    }
    
    const result = await dispatch(getMainPost(obj))
    setPostList((prev)=>[...prev,...result.payload.data.results])
    setApiSending(false)
  }
  
  const reportCategoryCalling = async ()=>{
    await dispatch(getReportCategory())
  }
  useEffect(() => {
    apiCalling()
  }, [sendCreated,category,offset])
  useEffect(()=>{
    setOffset(0)
    setPostList([])
  },[category])
  useEffect(() => {
    apiCalling()
    reportCategoryCalling()
    checkScroll();
    // document.querySelector("#post-search button").addEventListener("click" , function (){
    //   const searchInput = document.querySelector("#post-search input").value
    //   // console.log(searchInput)
    //   setOffset(0)
    //   setPostList([])
    //   apiCalling(searchInput)
      
    // })
    const button = document.querySelector("#post-search button");
    const input = document.querySelector("#post-search input");

    const handler = () => {
      const searchInput = input.value.trim();
      setOffset(0)
      setPostList([])
      apiCalling(searchInput)
    };

    // Add click listener
    button.addEventListener("click", handler);

    // Add Enter key listener
    const keyHandler = (e) => {
      if (e.key === "Enter") {
        handler();
      }
    };
    input.addEventListener("keydown", keyHandler);

    // Cleanup
    return () => {
      button.removeEventListener("click", handler);
      input.removeEventListener("keydown", keyHandler);
    };
  }, [])

  // useEffect(()=>{
  //   apiCalling()
  //   offsetChange()

  // },[offset])


  function checkScroll() {
    
    const target = document.getElementById('target');
    const scrollable = document.querySelector('.scrollable');
    scrollable.addEventListener('scroll',()=>{
      const scrollableRect = scrollable.getBoundingClientRect();
      const targetRect = target.getBoundingClientRect();
      if (targetRect.top < scrollableRect.bottom && targetRect.bottom > scrollableRect.top) {
      
        target.textContent = '.';
      if(apiSending === false){
        setOffset((prev)=> prev+10)
      }
      } else {
        //if desire div is not in scroll view to implement when u want to add condt
        target.textContent = 'Div is not in view';
      }
    })
  }
  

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
          <TextCom color={theme.textColor}>{name}</TextCom>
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
            <div className="d-flex justify-content-center align-items-center gap-2 addPost">
              <div className="search" id="post-search">
                <input
                  type="text"
                  name="search"
                 
                  placeholder="Search"
                 
                  // value={search}
                  // onChange={(e) => setSearch(e.target.value)}
                />
                <button><AiOutlineSearch fill={theme.textColor} size={30} /></button>
              </div>
            </div>

            <div className="addPost ">
              <div className="d-flex align-items-center justify-content-between">
                <TextCom size={20} color={theme.textColor}>Accounts</TextCom>
                <Link to='/app/searchAll' style={{color : theme.textColor}} color={theme.textColor}>See All</Link>
              </div>
              <div className="accounts-list-container mt-3">
                  <div className="account">
                    <img src="#" />
                    <div className="d-flex mt-2 justify-content-between">
                      <p className="name">Timmy</p>
                      <div className='position-relative hover-func'>
                          <BsThreeDotsVertical fill='black' size={20} />
                          <div className="comment-func-block">
                            <TextCom size={16} color={'black'}>Add Friend</TextCom>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="account">
                    <img src="#" />
                    <div className="d-flex mt-2 justify-content-between">
                      <p className="name">Timmy</p>
                      <div className='position-relative hover-func'>
                          <BsThreeDotsVertical fill='black' size={20} />
                          <div className="comment-func-block">
                            <TextCom size={16} color={'black'}>Add Friend</TextCom>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="account">
                    <img src="#" />
                    <div className="d-flex mt-2 justify-content-between">
                      <p className="name">Timmy</p>
                      <div className='position-relative hover-func'>
                          <BsThreeDotsVertical fill='black' size={20} />
                          <div className="comment-func-block">
                            <TextCom size={16} color={'black'}>Add Friend</TextCom>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="account">
                    <img src="#" />
                    <div className="d-flex mt-2 justify-content-between">
                      <p className="name">Timmy</p>
                      <div className='position-relative hover-func'>
                          <BsThreeDotsVertical fill='black' size={20} />
                          <div className="comment-func-block">
                            <TextCom size={16} color={'black'}>Add Friend</TextCom>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="account">
                    <img src="#" />
                    <div className="d-flex mt-2 justify-content-between">
                      <p className="name">Timmy</p>
                      <div className='position-relative hover-func'>
                          <BsThreeDotsVertical fill='black' size={20} />
                          <div className="comment-func-block">
                            <TextCom size={16} color={'black'}>Add Friend</TextCom>
                          </div>
                      </div>
                    </div>
                  </div>
                  <div className="account">
                    <img src="#" />
                    <div className="d-flex mt-2 justify-content-between">
                      <p className="name">Timmy</p>
                      <div className='position-relative hover-func'>
                          <BsThreeDotsVertical fill='black' size={20} />
                          <div className="comment-func-block">
                            <TextCom size={16} color={'black'}>Add Friend</TextCom>
                          </div>
                      </div>
                    </div>
                  </div>
              </div>
            </div>

            <div className="Post scrollable" style={{ height: `${Number(dimensions) - `${CheckMediaWidth() ? 330 : 360}`}px` }}>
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
              <div class="target" id="target">
                <TextCom color={theme.textColor} size={22} ></TextCom>
                </div>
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
      <CreatePost modal={createPost} setModal={setCreatePost} setSendCreated={setSendCreated} apiCalling={apiCalling} setOffset={setOffset} setPostList={setPostList} />

      {/* {location.state.message} */}
    </StyledMainHome>
  )
}
export { Search }