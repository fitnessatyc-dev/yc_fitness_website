// export {}
import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { Link, useLocation, useParams } from "react-router-dom"
import PureModal from 'react-pure-modal';
import { FaArchive, FaCheck, FaRegBell, FaVideo } from "react-icons/fa"
import MyanmarFlag from '../../../assets/myanmarflag.svg'
import { AiOutlineSearch, AiOutlineQuestionCircle } from "react-icons/ai"

import { LefColumn, ButtonCom, CheckMediaWidth, TextCom, RightSideChatActivity } from "../../component";
import { StyledMessageList, StyledOneToOneChat } from "../../theme"
import { useDispatch, useSelector } from "react-redux";
import WebSocketManager from "../../component/SocketController";
import { acceptChatRequest, archiveChat, callAllChannel, callGroupChatID, deleteConvo, getAgoraDetails, getCallHistory, leaveCall, rejectChatRequest, rejectIncomingCall, unarchiveChat } from "../../store/chat/chatSlice";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaUserPlus } from "react-icons/fa6";
import Swal from "sweetalert2";
import { setTheme, userBlockUnblock } from "../../store";
import { RxCross1, RxCross2 } from "react-icons/rx";
import { ImCross } from "react-icons/im";
import DefaultProfile from '../../../assets/default-profile.png'
import { useTheme } from "styled-components";
import { MdCallMade, MdCallMissedOutgoing, MdCallReceived } from "react-icons/md";

import {
  LocalUser,
  RemoteUser,
  useIsConnected,
  useJoin,
  useLocalMicrophoneTrack,
  useLocalCameraTrack,
  usePublish,
  useRemoteUsers,
  useRTCClient,
} from "agora-rtc-react";
import { clearActiveCall, clearIncomingCall, clearRemoteCount, setActiveCall, setCallStatus } from "../../store/call/callSlice";
import CallScreen from "../../component/CallScreen";
import { IoCallSharp } from "react-icons/io5";

const MessageList = () => {
    const params = useParams()
    const userData = useSelector((state) => state.auth.user_data);
    const dispatch = useDispatch()
    const [dimensions, setDimensions] = useState(0);
    const [groupList,setGroupList] = useState([])
    const [modal,setModal] = useState(false)
    const [archiveModal,setArchiveModal] = useState(false)
    const [groupName,setGroupName] = useState("")
    const [offset,setOffset] = useState(0)
    const [loading, setLoading] = useState(false);
    const isFetching = useRef(false);
    const [archivedChats, setArchivedChats] = useState([])
    const [currentTab, setCurrentTab] = useState("chats")
    const [requestCount, setRequestCount] = useState(0)
    const [requestList, setRequestList] = useState([])
    const [callList, setCallList] = useState([])

    const location = useLocation();
    const {refresh ,from } = location.state || {};
  
    // agora call start
    const audioRef = useRef(null);
    const client = useRTCClient()
    const [micOn, setMic] = useState(false);
    const [cameraOn, setCamera] = useState(false);
    const { localMicrophoneTrack } = useLocalMicrophoneTrack(micOn);
    const { localCameraTrack } = useLocalCameraTrack(cameraOn);
    const { activeCall, status } = useSelector((state) => state.call);
    const [calling, setCalling] = useState(false);
    
    const [appId, setAppId] = useState("ae1d487dfa894e7e8c48a83ff5c9d050"); 
    const [agoraChannel, setAgoraChannel] = useState(""); 
    const [agoraToken, setAgoraToken] = useState("");
    const [rtmToken, setRTMToken] = useState("");
    const [agoraUID, setAgoraUID] = useState('')

    const incomingCall = useSelector((state) => state.call.incoming);
    const [isIncoming, setIsIncoming] = useState(false)

    useEffect(() => {
        if(incomingCall){
            setIsIncoming(true)
        }else{
            setIsIncoming(false)
        }
    },[incomingCall])

    const [callType, setCallType] = useState('')

    // agora call end

    const limit = 10;
    const loadMoreRef = useRef(null);
    const [hasMore, setHasMore] = useState(true); // already needed

    const theme = useTheme()

    const currentTheme = useSelector((state) => state.theme.current)

    useLayoutEffect(() => {
      function updateSize() {
        setDimensions(window.innerHeight);
      }
      window.addEventListener("resize", updateSize);
      updateSize();
      return () => window.removeEventListener("resize", updateSize);
    }, [])

    const allChatList = async (reset)=>{
        if (isFetching.current) return; // Avoid duplicate API calls
        isFetching.current = true;
        setLoading(true);
        console.log("from",from)
        let apiObj = {
          offset: reset === 'reset' ? 0 : offset,
          limit: 10,
        }
        if(from && from === "training"){
          apiObj.trainer_chat = true
        }else{
          apiObj.trainer_chat = false
        }

        console.log("from",apiObj)
        try {
          const res = await dispatch(callAllChannel(apiObj))

          if(res.payload.request_channel_count){
            setRequestCount(res.payload.request_channel_count)
          }

          if(res.payload.channels && res.payload.channels.length > 0){
            // const obj = [...res.payload.channels]
            console.log("channels", apiObj)
            // setGroupList(obj.reverse())
            setGroupList((prevData) => {
              // console.log("channels",prevData)
              return [...res.payload.channels]}); // Append new data
              setOffset((prevOffset) => prevOffset + limit); // Increase offset
          }
        } catch (error) {
          console.log(error)
        }finally {
          isFetching.current = false;
          setLoading(false);
        }
        
      }
    const loadMore = async () => {
      if (isFetching.current) return; // Avoid duplicate API calls
      isFetching.current = true;
      setLoading(true);
    
      const apiObj = {
        offset: offset,
        limit: limit,
      };

      if(from && from === "training"){
          apiObj.trainer_chat = true
        }else{
          apiObj.trainer_chat = false
        }
    
      try {
        const res = await dispatch(callAllChannel(apiObj));
        console.log("channels", apiObj);
    
        if (res.payload.channels && res.payload.channels.length > 0) {
          setGroupList((prevData) => [...prevData, ...res.payload.channels]);
          setOffset((prevOffset) => prevOffset + limit);
    
          if (res.payload.channels.length < limit) {
            // 👈 If less than limit, no more data
            setHasMore(false);
          }
        } else {
          // 👈 No channels at all, also no more data
          setHasMore(false);
        }
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        isFetching.current = false;
        setLoading(false);
      }
    };
      

    const fetchArchiveChats = async () => {
      let obj = {
        "archive_chat": true
      }

      if(from && from === "training"){
          obj.trainer_chat = true
        }else{
          obj.trainer_chat = false
        }

      const res = await dispatch(callAllChannel(obj))
      console.log('archive chats',res)
      if(res.payload.channels && res.payload.channels.length > 0){
        setArchivedChats(res.payload.channels)
      }else{
        setArchivedChats([])
      }
    }
    

    useEffect(()=>{
        allChatList()
        fetchArchiveChats()
        fetchRequests()
        fetchCalls()
        
    },[])

    useEffect(() => {
    if (refresh) {
      console.log("🔁 Refresh triggered from Link state");
      allChatList("reset");
      fetchArchiveChats();
      fetchRequests();
      fetchCalls();
    }
  }, [refresh]); // runs again if `refresh` changes

    useEffect(() => {
      if (!loadMoreRef.current) return;
    
      const observer = new IntersectionObserver((entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          if (hasMore && !loading && !isFetching.current) {
            console.log("Loading more data...");
            loadMore(); // 👈 when visible, load more
          }
        }
      }, {
        threshold: 0.5, // fully visible
      });
      console.log("Observer set");
      observer.observe(loadMoreRef.current);
    
      return () => {
        if (loadMoreRef.current) {
          observer.unobserve(loadMoreRef.current);
        }
      };
    }, [hasMore, loading]);

      const submitForm = async ()=>{
        const obj = {
            "model": "mail.channel",
            "method": "channel_create",
            "args": [`${groupName}`],
            "path":"mail.channel/channel_create",
            "kwargs":{
                "group_id":2,
                "member_plan_id": "",
                "proficient_level": "",
                "gender": "",
                "main_goal_body_type": ""
            }
        }

        const res = await dispatch(callGroupChatID(obj))
       await allChatList()
        setModal(false)
        setGroupName("")
      }

      const handleUnArchive = async (id) => {
        const obj = {
          "channel_id": id,
          "partner_id": userData.partner_id
        }
        try {
          const res = await dispatch(unarchiveChat(obj))
          // console.log("unarchive" , res)
          if(res.payload.isFullFilled){
            const Toast = Swal.mixin({
              toast: true,
              position: "top-end",
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
              didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
              }
            });
            Toast.fire({
              icon: "success",
              title: "Successfully unarchived chat!!"
            });
            // setOffset(0)
            fetchArchiveChats()
            allChatList('reset')
          }
        } catch (error) {
          console.log(error)
        }
      }

      const handleArchive = async (id) => {
        const obj = {
          "channel_id": id,
          "partner_id": userData.partner_id
        }
        try {
              const res = await dispatch(archiveChat(obj))
              // console.log("archive chat", res)
              if(res.payload.isFullFilled){
                const Toast = Swal.mixin({
                  toast: true,
                  position: "top-end",
                  showConfirmButton: false,
                  timer: 3000,
                  timerProgressBar: true,
                  didOpen: (toast) => {
                    toast.onmouseenter = Swal.stopTimer;
                    toast.onmouseleave = Swal.resumeTimer;
                  }
                });
                Toast.fire({
                  icon: "success",
                  title: "Successfully archived chat!!"
                });
                // setOffset(0)
                fetchArchiveChats()
                allChatList('reset')
              }
            } catch (error) {
              console.log(error)
            }
      }
      const handleDeleteConvo = async (item) => {
          const obj = {
            "channel_id": Number(item.channel.id),
            "partner_id": Number(userData.partner_id)
          }
          console.log("delete chat", obj)
          try {
            const res = await dispatch(deleteConvo(obj))
            console.log("delete chat", res)
            if(res.payload.isFullFilled){
              const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                }
              });
              Toast.fire({
                icon: "success",
                title: "Successfully deleted conversation!!"
              });
              allChatList('reset')
            }
          } catch (error) {
            console.log(error)
          }
        }

      const handleBlock = async (action,item) => {
          
          if(item.partner.id){
      
            const obj = {
              "action": action,
              "block_partner_id": item.partner.id
            }
            const res = await dispatch(userBlockUnblock(obj))
            // console.log("block item",res)
            
            if(res.payload.isFullFilled){
              const Toast = Swal.mixin({
                toast: true,
                position: "top-end",
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true,
                didOpen: (toast) => {
                  toast.onmouseenter = Swal.stopTimer;
                  toast.onmouseleave = Swal.resumeTimer;
                }
              });
              Toast.fire({
                icon: "success",
                title: `Successfully ${action === "create" ? "blocked" : "unblocked"}!!`
              });
              allChatList('reset')
            }
          }
        }

      const fetchRequests = async () => {
        let obj = {
          "request_chat": true
        }

        if(from && from === "training"){
          obj.trainer_chat = true
        }else{
          obj.trainer_chat = false
        }

        const res = await dispatch(callAllChannel(obj))
        console.log("requests", res)
        if(res.payload.channels && res.payload.channels.length > 0){
          setRequestList(res.payload.channels)
        }else{
          setRequestList([])
        }

      }
      const fetchCalls = async () => {
        let obj = {
          "trainer_chat": false
        }

        if(from && from === "training"){
          obj.trainer_chat = true
        }else{
          obj.trainer_chat = false
        }

        const res = await dispatch(getCallHistory(obj))
        console.log("calls", res)
        if(res.payload.data && res.payload.data.length > 0){
          setCallList(res.payload.data)
        }else{
          setCallList([])
        }

      }

      const handleRequestAccept = async (id) => {
        const obj = {
          "channel_id": Number(id),
          "partner_id": userData.partner_id
        }
        try {
          const res = await dispatch(acceptChatRequest(obj))
          console.log("accept chat request", res)
          if(res.payload.isFullFilled){
            const Toast = Swal.mixin({
              toast: true,
              position: "top-end",
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
              didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
              }
            });
            Toast.fire({
              icon: "success",
              title: "Successfully accepted chat request!!"
            });
            // setOffset(0)
            fetchRequests()
            allChatList('reset')
          }
        } catch (error) {
          console.log(error)
        }
      }
      const handleRequestRejected = async (id) => {
        const obj = {
          "channel_id": Number(id),
          "partner_id": userData.partner_id
        }
        try {
          const res = await dispatch(rejectChatRequest(obj))
          console.log("reject chat request", res)
          if(res.payload.isFullFilled){
            const Toast = Swal.mixin({
              toast: true,
              position: "top-end",
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
              didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
              }
            });
            Toast.fire({
              icon: "success",
              title: "Successfully rejected chat request!!"
            });
            // setOffset(0)
            fetchRequests()
            allChatList('reset')
          }
        } catch (error) {
          console.log(error)
        }
      }

    const onCallIconClick = async (callType,channel_id) => {
        setCallType(callType)
        // if(disableKeyboard){
        //     alert("Can’t make a call for blocked person");
        //     return
        // }

        const obj = {    
            channel_id : Number(channel_id),
            call_type : callType
        }
        

        try {
            const res = await dispatch(getAgoraDetails(obj));
            console.log("call icon click", res)
            if(res.payload.isFullFilled && res.payload.data.id){
                console.log("agora details", res)
                setAgoraChannel(`${res.payload.data.channel_id}`)
                setAgoraToken(res.payload.data.token)
                setRTMToken(res.payload.data.rtm_token)
                setAgoraUID(res.payload.data.partner_id)
                dispatch(setActiveCall({
                    ...res.payload.data,
                }));
                dispatch(setCallStatus("ringing")); // waiting for accept
            }
        }catch(error){
            console.log(error)
        }


    }

    const onLeaveCall = async () => {
            
        try {
            const obj = {
            id : Number(activeCall.id),
            user_id : Number(userData.id)
            }

            const res = await dispatch(leaveCall(obj))
            console.log("accept incoming leave", res)
            if(res.payload.isFullFilled){
                
                declineCall()
                
                // client.leave()
            }
        } catch (error) {
            console.log(error)
        }
    }

    const declineCall = async () => {
        try {
            const obj = {
            id : Number(activeCall.id),
            user_id : Number(userData.id)
            }

            const res = await dispatch(rejectIncomingCall(obj))
            
            if(res.payload.isFullFilled){
                dispatch(clearActiveCall())
                dispatch(clearActiveCall())
                dispatch(clearRemoteCount())
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        if (status === 'ringing') {
          audioRef.current = new Audio("../../assets/ringtone.mp3");
          audioRef.current.loop = true;
    
          if (document.visibilityState === "visible") {
            audioRef.current.play().catch((err) => {
              console.warn("Autoplay blocked:", err);
              if ("vibrate" in navigator) {
                navigator.vibrate([500, 300, 500]);
              }
            });
          }
    
        } else {
          stopRingtone()
        }
    
        return () => {
          if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
          }
          
        };
      }, [status]);
    
      const stopRingtone = () => {
        if (audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0;
        }
      };

    return (
        <StyledMessageList>
           {status === "ringing" && (
              <div className="incoming-modal">
                  <p>Calling {activeCall?.channel_name || "User"}...</p>
                  <div className='call-buttons'>
                      <button className="decline" onClick={() => {
                          onLeaveCall()
                          dispatch(setCallStatus("idle"))
                      }}>Cancel</button>
                  </div>
              </div>
              )}
              
              {
                  ((typeof activeCall === "object" && activeCall !== null) && status === "in-call")  && (<CallScreen userData={userData} callType={callType} appId={appId} agoraChannel={agoraChannel} agoraToken={agoraToken} rtmToken={rtmToken} agoraUID={agoraUID} calling={true} onLeaveCall={onLeaveCall}/>)
              }
          <div className={`navbar`}>
            <div className="row w-100">
              <div className="col-md-4"></div>
              <div className="col-md-4">
                <div className="search">
                  <input
                    type="text"
                    name="search"
                    id="search"
                    placeholder="Search"
                  />
                  <ButtonCom icon={<AiOutlineSearch fill={theme.textColor} size={30} />} className={'transparent'} />
                </div>
              </div>
              <div className="col-md-4">
                <div className="w-100 d-flex justify-content-end align-items-center gap-3">
                  <select value={currentTheme} onChange={(e) => dispatch(setTheme(e.target.value))} className="theme-select">
                    <option value="light">Light</option>
                    <option value="dark">Dark</option>
                    <option value="pink">Pink</option>
                  </select>
                  <Link to="/notifications"><FaRegBell fill={theme.textColor} size={30} /></Link>
                  <img src={MyanmarFlag} alt="" className="img-fluid" style={{ maxWidth: '10%' }} />
                  <TextCom color={theme.textColor}>Logo</TextCom>
                </div>
              </div>
            </div>
          </div>
          <div className="container-fluid overflow-hidden">
            <div className="row">
              <div className={`${CheckMediaWidth() ? 'col-md-3' : 'col-md-2'} position-relative`}>
                <LefColumn />
              </div>
              <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-7'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>
                <div className="d-flex align-items-center gap-2 m-3">
                  <div className="create-group cursor-pointer" onClick={()=>setModal(true)}>
                  <FaUserPlus />
                  <TextCom>Create Group</TextCom>
                  </div>
                  <div className="create-group cursor-pointer " onClick={()=>setArchiveModal(true)}>
                  <FaArchive />
                  <TextCom>Archived Chats</TextCom>
                  </div>

                </div>
                <div className="d-flex align-items-center justify-content-around mb-4">
                  <div className="position-relative">
                    <TextCom color={theme.textColor} size={'18'} onClick={() => setCurrentTab("chats")} style={{borderBottom : currentTab === "chats" ? `2px solid ${theme.textColor}` : ""}} className={`px-3 cursor-pointer`} >Chats</TextCom>
                    <p className="bg-danger rounded-circle position-absolute count-bubble">
                      {userData.total_unread_count}
                    </p>
                  </div>
                  <div className="position-relative">
                    <TextCom color={theme.textColor} size={'18'} onClick={() => setCurrentTab("requests")} style={{borderBottom : currentTab === "requests" ? `2px solid ${theme.textColor}` : ""}} className="px-3 cursor-pointer">Requests</TextCom>
                    <p className="bg-danger rounded-circle position-absolute count-bubble">
                      {requestCount}
                    </p>
                  </div>
                  <TextCom color={theme.textColor} size={'18'} onClick={() => setCurrentTab("calls")} style={{borderBottom : currentTab === "calls" ? `2px solid ${theme.textColor}` : ""}} className="px-3 cursor-pointer">Calls</TextCom>
                </div>
                {
                  currentTab === "chats" &&
                  <>
                    <div className="group">
                    {
                      groupList && groupList.length > 0 ?groupList.map((item,idx)=>{
                        const chatMembers = item.channel.channelMembers[0][1].filter((person, index) => {
                          if(person.persona.partner.user.id !== userData.id){
                            return person
                          }
                        })

                        console.log("chat icon",item)
                      // )
                        if(item.name !== "general"){
                          return <div className="d-flex align-items-center justify-content-between groupItem mx-3 mb-3 chat-row">
                          <Link to={`/message/${item.id}`}  className=" d-flex align-items-center gap-2 " key={idx}>
                            <div className="group-circle">
                            {
                              item.is_mentioned && item.is_mentioned === true ? <div className="position-absolute bg-danger rounded-circle mentioned-bubble">@</div> : ""
                            }
                            {
                              item.channel?.serverMessageUnreadCounter && item.channel?.serverMessageUnreadCounter > 0 ? <div className="position-absolute bg-danger rounded-circle count-bubble">{item.channel?.serverMessageUnreadCounter}</div> : ""
                            }
                              {
                                item.channel?.channel_type === "channel" ? 
                                <HiMiniUserGroup size={30} fill="black" />
                                :
                                
                                <img src={chatMembers.length > 0 && chatMembers[0].persona.partner.image_1920 !== "" ? chatMembers[0].persona.partner.image_1920 : DefaultProfile} style={{width : "50px", height: "50px", borderRadius : "50%"}}/>
                              }
                              
                            </div>
                            <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                              <TextCom color={theme.textColor} size={'18'}>
                              {item.channel?.channel_type === "channel" ? item.name : chatMembers.length > 0 ? item.block_from.includes(Number(chatMembers.length > 0 ? chatMembers[0].persona.partner.id : 0)) ? "user@yc" : chatMembers.map((member) => {return member.persona.partner.name}) : ""
                            }
                                </TextCom>
                              
                            </div>
                          </Link>
                          <div className="d-flex align-items-center justify-content-center gap-2">
                            <ButtonCom onClick={() => handleArchive(item.id)}>Archive</ButtonCom>
                            {item.channel?.channel_type !== "channel" ? !item.block_to.includes(Number(chatMembers.length > 0 ? chatMembers[0].persona.partner.id : 0)) ? <ButtonCom  size={16} onClick={(e) => {
                                if(chatMembers.length > 0 && chatMembers[0].persona) {
                                  handleBlock("create",chatMembers[0].persona)
                                }
                                }}>Block</ButtonCom> : 
                                <ButtonCom size={16}  onClick={(e) => {
                                  if(chatMembers.length > 0 && chatMembers[0].persona) {
                                    handleBlock("unblock",chatMembers[0].persona)
                                  }
                                  }}>Unblock</ButtonCom>
                                : 
                                ""
                              }
                              <ButtonCom color='#e83333' className={'fw-bold font-red'} onClick={(e) => handleDeleteConvo(item,e)}>Delete</ButtonCom>
                          </div>
                          </div>
                        }
                      })
                      :
                      <TextCom className="text-center" size={18}>No Chat</TextCom>
                    }
                    </div>
                    {hasMore && (
                      <p 
                        color={theme.textColor} 
                        size={'18'} 
                        onClick={loadMore} 
                        disabled={loading} 
                        className="text-center"
                        ref={loadMoreRef} // 👈 observe this
                      >
                        {loading ? "Loading..." : "Load More"}
                      </p>
                    )}
                  </>
                }
                {
                  currentTab === "requests" &&
                  <>
                    <div className="group">
                      {
                        requestList && requestList.length > 0 ? requestList.map((item,idx) => {
                          const chatMembers = item.channel.channelMembers[0][1].filter((person, index) => {
                            if(person.persona.partner.user.id !== userData.id){
                              return person
                            }
                          })
                          return (
                            <div className="d-flex align-items-center justify-content-between groupItem mx-3 mb-3 chat-row">
                              <Link to={`/message/${item.id}`} state={"chat_request"}  className=" d-flex align-items-center gap-2 " key={idx}>
                                <div className="group-circle">
                                {
                                  item.channel?.channel_type === "channel" ? 
                                  <HiMiniUserGroup size={30} fill="black" />
                                  :
                                  
                                  <img src={chatMembers.length > 0 && chatMembers[0].persona.partner.image_1920 !== "" ? chatMembers[0].persona.partner.image_1920 : DefaultProfile} style={{width : "50px", height: "50px", borderRadius : "50%"}}/>
                                }
                                </div>
                                <div>
                                  <TextCom color={theme.textColor} size={"18"}>{item.channel?.channel_type === "channel" ? item.name : chatMembers.length > 0 ? item.block_from.includes(Number(chatMembers.length > 0 ? chatMembers[0].persona.partner.id : 0)) ? "user@yc" : chatMembers.map((member) => {return member.persona.partner.name}) : ""}</TextCom>
                                  <TextCom color={theme.textColor} size={"16"}>Sent a new message request</TextCom>
                                </div>
                              </Link>
                              <div className="d-flex align-items-center gap-2">
                              <ButtonCom size={16} className={'py-2 px-2'} onClick={() => handleRequestAccept(item.id)}>
                                <FaCheck />
                              </ButtonCom>
                              <ButtonCom bgColor="transparent" bordercolor={theme.textColor} color={theme.textColor} size={16} className={'py-2 px-2 bg-none'} onClick={() => handleRequestRejected(item.id)}>
                                <ImCross/>
                              </ButtonCom>
                              </div>
                            </div>
                          )
                        }) : <TextCom className="text-center" size={18}>No Request</TextCom>
                      }
                    
                    </div>
                  </>
                }

                {
                  currentTab === "calls" &&
                  <>
                    <div className="group">
                      {
                        callList && callList.length > 0 ? (
                          callList.map((item, idx) => {
                            // find the other participant (not the current user)
                            const otherMember = item.member_ids?.find(
                              (m) => Number(m.id) !== Number(userData.partner_id)
                            );

                            const imageSrc =
                              otherMember?.image && otherMember.image !== ""
                                ? otherMember.image
                                : DefaultProfile;

                            const callDate = new Date(item.creat_datetime);
                            const now = new Date();

                            // check if callDate is today
                            const isToday =
                              callDate.getDate() === now.getDate() &&
                              callDate.getMonth() === now.getMonth() &&
                              callDate.getFullYear() === now.getFullYear();

                            const timeString = isToday
                              ? callDate.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: true })
                              : callDate.toLocaleString([], {
                                  month: "short",
                                  day: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                  hour12: true,
                                });

                            return (
                              <div
                                key={idx}
                                className="d-flex align-items-center justify-content-between groupItem mx-3 mb-3 chat-row"
                              >
                                <Link
                                  to={"#"}
                                  state={"chat_request"}
                                  className="d-flex align-items-center gap-2"
                                >
                                  <div className="group-circle">
                                    {item.channel_type === "channel" ? (
                                      <HiMiniUserGroup size={30} fill="black" />
                                    ) : (
                                      <img
                                        src={imageSrc}
                                        alt={otherMember?.name || "User"}
                                        style={{
                                          width: "50px",
                                          height: "50px",
                                          borderRadius: "50%",
                                          objectFit: "cover",
                                        }}
                                      />
                                    )}
                                  </div>

                                  <div>
                                    <TextCom color={theme.textColor} size={"18"}>
                                      {otherMember?.name || "Unknown User"}
                                    </TextCom>

                                    <div className="d-flex align-items-center gap-2">
                                      {item.call_status === "incoming" ? (
                                        <MdCallReceived size={16} color={theme.textColor} />
                                      ) : (
                                        <MdCallMade size={16} color={theme.textColor} />
                                      )}
                                      <TextCom color={theme.textColor} size={"14"}>
                                        {item.call_status.charAt(0).toUpperCase() +
                                          item.call_status.slice(1)}{" "}
                                        ({item.call_type})
                                      </TextCom>
                                    </div>

                                    <TextCom color={theme.textColor} size={"14"}>
                                      {timeString}
                                    </TextCom>
                                  </div>
                                </Link>

                                <div className="d-flex align-items-center gap-4">
                                  <IoCallSharp
                                    color={theme.textColor}
                                    size={"24"}
                                    className="cursor-pointer"
                                    onClick={() => onCallIconClick("audio",item.channel_id.id)}
                                  />
                                  <FaVideo
                                    color={theme.textColor}
                                    size={"24"}
                                    className="cursor-pointer"
                                    onClick={() => onCallIconClick("video",item.channel_id.id)}
                                  />
                                </div>
                              </div>
                            );
                          })
                        ) : (
                          <TextCom className="text-center" size={18}>
                            No Request
                          </TextCom>
                        )
                      }
                    
                    </div>
                  </>
                }
                
              </div>
              

              <div className={`col-md-3`}>
                <RightSideChatActivity />
              </div>
            </div>
          </div>



            <PureModal
              replace={true}
              isOpen={modal}
              scrollable={true}
              onClose={() => {
                setModal(false);
                return true;
              }}
              // style={{width : "400px"}}
            >
              <div className="modalForm">
              
                <div className="mt-5">
                  <textarea placeholder="Name a Group" className="text-area" value={groupName} onChange={(e)=>setGroupName(e.target.value)} />
                </div>
                
                <div className="mt-3 CheckBgColor d-flex justify-content-center align-items-center cursor-pointer" onClick={()=>submitForm()}>
                  <TextCom size={20}> Create Group</TextCom>
                </div>
              </div>

            </PureModal>
            <PureModal
              replace={true}
              isOpen={archiveModal}
              scrollable={true}
              onClose={() => {
                setArchiveModal(false);
                return true;
              }}
              width="400px"
            >
              <div className="modalForm" >
                <TextCom size={25} color={theme.textColor}>Archived Chats</TextCom>
                <div className="archived-chat-list mt-3">
                {
                  archivedChats && archivedChats.length > 0 ? archivedChats.map((item,idx)=>{
                    const chatMembers = item.channel.channelMembers[0][1].filter((person, index) => {
                      if(person.persona.partner.user.id !== userData.id){
                        return person
                      }
                    })

                    
                  return <div className="d-flex align-items-center justify-content-between mb-3">
                  <Link to={`/message/${item.id}`}  className="groupItem d-flex align-items-center gap-2" key={idx}>
                    <div className="group-circle">
                      {
                        item.channel?.channel_type === "channel" ? 
                        <HiMiniUserGroup size={30} fill="black" />
                        :
                        
                        <img src={chatMembers.length > 0 && chatMembers[0].persona.partner.image_1920 !== "" ? chatMembers[0].persona.partner.image_1920  : DefaultProfile} style={{width : "50px", height: "50px", borderRadius : "50%"}}/>
                      }
                      
                    </div>
                    <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                      <TextCom color={theme.textColor} size={'18'}>
                      {item.channel?.channel_type === "channel" ? item.name : chatMembers.length > 0 ? chatMembers.map((member) => {return member.persona.partner.name}) : ""
                    }
                        </TextCom>
                      
                    </div>
                  </Link>
                  <ButtonCom onClick={() => handleUnArchive(item.id)}>Unarchive</ButtonCom>
                  </div>
                }) : <TextCom>No Archived Chats</TextCom>
                }
                </div>
              </div>

            </PureModal>
        </StyledMessageList>
    )
}

export { MessageList }