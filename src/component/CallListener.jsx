// src/components/CallListener.jsx
import { useEffect, useRef, useState } from "react";
import { onMessageListener } from "../firebase";
import { useDispatch, useSelector } from "react-redux";
import { clearActiveCall, clearIncomingCall, setIncomingCall, setCallStatus, clearRemoteCount } from "../store/call/callSlice";
import { matchPath, useLocation } from "react-router-dom";
import Swal from "sweetalert2";
import { useLocalCameraTrack, useLocalMicrophoneTrack, useRemoteUsers, useRTCClient } from "agora-rtc-react";
import { getCallQueue, leaveCall, rejectIncomingCall } from "../store/chat/chatSlice";
import { endCall } from "../utils/endCall";

const CallListener = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const client = useRTCClient();
  const [micOn, setMic] = useState(false);
  const [cameraOn, setCamera] = useState(false);
  const { localMicrophoneTrack } = useLocalMicrophoneTrack(micOn);
  const { localCameraTrack } = useLocalCameraTrack(cameraOn);
  const userData = useSelector((state) => state.auth.user_data);
  const remoteCount = useSelector((state) => state.call.remoteCount);
  const incomingCall = useSelector((state) => state.call.incoming);
  const activeCall = useSelector((state) => state.call.activeCall);
  const [currentlyIncoming, setCurrentlyIncoming] = useState(false)
  

  // Refs to always hold latest values for use inside the callback
  const incomingCallRef = useRef(incomingCall);
  const activeCallRef = useRef(activeCall);
  const currentlyIncomingRef = useRef(currentlyIncoming);
  // const remoteUsersRef = useRef(remoteUsers);
  const clientRef = useRef(client);
  

  // keep refs in sync
  useEffect(() => { incomingCallRef.current = incomingCall; }, [incomingCall]);
  useEffect(() => { activeCallRef.current = activeCall; }, [activeCall]);
  useEffect(() => { currentlyIncomingRef.current = currentlyIncoming; }, [currentlyIncoming]);
  // useEffect(() => { remoteUsersRef.current = remoteUsers; }, [remoteUsers]);
  useEffect(() => { clientRef.current = client; }, [client]);

  useEffect(() => {
    if(typeof incomingCall === "object" && incomingCall !== null){
      setCurrentlyIncoming(true)
      } else {
      setCurrentlyIncoming(false);
    }
   
  },[incomingCall])

  const remoteCountRef = useRef(remoteCount);
  useEffect(() => {
    remoteCountRef.current = remoteCount;
  }, [remoteCount]);



  useEffect(() => {
    console.log("app layout")
    const unsubscribe = onMessageListener(async (payload) => {
        console.log("call listener", payload)
        const data = payload?.data;
        if (data?.type === "call-request") {
          setTimeout(async () => {
              try {
              const obj = {
                agora_rtc_id : Number(data.id),
                user_id : Number(userData.id)
              }

              
        
              const res = await dispatch(getCallQueue(obj))
              
              if(res.payload.isFullFilled){
                  const safeChannelName = data.channel_name;
                  dispatch(
                  setIncomingCall({
                      id: data.id,
                      callType: data.call_type,
                      channelId: data.channel_id,
                      channelName: safeChannelName,
                      token: data.token,
                      callerName: data.channel_name,
                      image: data.channel_image,
                      call_type : data.call_type
                  })
                  );
                 
                  // setCalling(true)
              }
            } catch (error) {
              console.log(error)
            }
          }, 2000);
            
            
            
        }else if (data?.type === "call-accept") {
          dispatch(setCallStatus("in-call"));
        }
        else if(data?.type === "call-reject"){
          const isGroupCall = data.channel_type === "channel";
          
          // local user + remote users
          const totalParticipants = remoteCountRef.current + 1;   
          
          
          if (!isGroupCall || totalParticipants <= 1) {
              dispatch(clearActiveCall());
              dispatch(clearIncomingCall());
              dispatch(setCallStatus("idle"));  
              dispatch(clearRemoteCount())          
            
          } else {
            console.log("Group call still active, not leaving");
          }
          
        }else{
            const isMessagePage = matchPath("/message/:id", location.pathname);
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
                if(payload.notification?.title && payload.notification?.title !== "" && !isMessagePage){
                Toast.fire({
                icon: "",
                title: payload.notification?.title,
                text : payload.notification?.body,
                });
            }
        }
    });

    

    return () => unsubscribe && unsubscribe();
  }, [location]);

  


  return null;
};

export default CallListener;
