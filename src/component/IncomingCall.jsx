import React, { useEffect, useRef, useState } from 'react'
import { StyledIncomingCall } from '../theme'
import { useTheme } from 'styled-components'
import { clearIncomingCall, clearRemoteCount } from "../store/call/callSlice";
import { useDispatch, useSelector } from 'react-redux';
import { acceptIncomingCall, leaveCall, rejectIncomingCall } from '../store/chat/chatSlice';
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
import CallScreen from './CallScreen';
import { endCall } from '../utils/endCall';


const IncomingCall = () => {
  const theme = useTheme()
  const call = useSelector((state) => state.call.incoming);
  const activeCall = useSelector((state) => state.call.activeCall);
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.auth.user_data);
  // dispatch(clearIncomingCall());
  const audioRef = useRef(null);
  const [isIncoming, setIsIncoming] = useState(false)
  const client = useRTCClient();
  const [counter, setCounter] = useState(60); // countdown timer
  const timerRef = useRef(null);

  // agora call start
  
  const [calling, setCalling] = useState(false);
  const isConnected = useIsConnected();
  const [appId, setAppId] = useState("ae1d487dfa894e7e8c48a83ff5c9d050"); 
  const [agoraChannel, setAgoraChannel] = useState(""); 
  const [agoraToken, setAgoraToken] = useState("");
  const [rtmToken, setRTMToken] = useState("");
  const [agoraUID, setAgoraUID] = useState('')

  //local user
  const [micOn, setMic] = useState(false);
  const [cameraOn, setCamera] = useState(false);
  const [localMicrophoneTrack, setLocalMicrophoneTrack] = useState(null);
  const [localCameraTrack, setLocalCameraTrack] = useState(null);
  // usePublish([localMicrophoneTrack, localCameraTrack]);
  //remote users
  const remoteUsers = useRemoteUsers();

  // agora call end

  useEffect(() => {
      if(!call && !activeCall){
        setCamera(false)
        setMic(false)
      }
      } , [call, activeCall])

  useEffect(() => {
    if (call) {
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

      setIsIncoming(true);
      setCounter(60);

      // start countdown
      timerRef.current = setInterval(() => {
        setCounter((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            handleDecline(); // auto-decline after 60s
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      setIsIncoming(false);
      setCalling(false);
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
      clearInterval(timerRef.current);
    };
  }, [call]);

  const stopRingtone = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    clearInterval(timerRef.current); // stop countdown
  };

  // if (!call) return null;

  const handleAccept = async () => {
    stopRingtone();
    setIsIncoming(false)
    // dispatch(clearIncomingCall());
    try {
      const obj = {
        id : call.id
      }

      const res = await dispatch(acceptIncomingCall(obj))
      console.log("accept incoming", res)
      if(res.payload.isFullFilled){
          console.log("agora details", res)
          setAgoraChannel(`${res.payload.channel}`)
          setAgoraToken(res.payload.token)
          setRTMToken(res.payload.rtm_token)
          setAgoraUID(userData.partner_id)
          // setCalling(true)
      }
    } catch (error) {
      console.log(error)
    }
    // Navigate to call screen or show call UI
  };

  useEffect(() => {
      if (agoraChannel && agoraToken) {
          console.log("agora details", agoraChannel, agoraToken)
          setCalling(true);
      }
  }, [agoraChannel, agoraToken]);

  const declineCall = async () => {
    setCalling(false)
    console.log("check call ids decline call", call.id)
    try {
      const obj = {
        id : Number(call.id),
        user_id : Number(userData.id)
      }

      const res = await dispatch(rejectIncomingCall(obj))
      if(res.payload.isFullFilled){
          console.log("accept incoming reject", res)
          if (localMicrophoneTrack) {
          localMicrophoneTrack.stop();
          localMicrophoneTrack.close();
          }

          // Stop and release camera track
          if (localCameraTrack) {
            localCameraTrack.stop();
            localCameraTrack.close();
          }

          client.leave();
          setMic(false);
          setCamera(false);
        // await endCall(client, dispatch, localMicrophoneTrack, localCameraTrack);
          dispatch(clearIncomingCall())
          dispatch(clearRemoteCount())

      }
    } catch (error) {
      console.log(error)
    }
  }

  const handleDecline = () => {
    stopRingtone();
    
    setIsIncoming(false)
    
    declineCall()
  };

  const onLeaveCall = async () => {
    
    stopRingtone();
    setIsIncoming(false)

    

    try {
      const obj = {
        agora_rtc_id : Number(call.id),
        user_id : Number(userData.id)
      }

      const res = await dispatch(leaveCall(obj))
      console.log("accept incoming leave", res)
      if(res.payload.isFullFilled){
          
          declineCall()
      }
    } catch (error) {
      console.log(error)
    }

    
  }
  return (
    <StyledIncomingCall>
      {
        isIncoming ? <>
            <div className='overlay'></div>
              <div className='incoming-modal'>
                <img src={call ? call.image : "#"} />
                <p>{call ? call.channelName : ""}</p>

                <p className='countdown'>Auto decline in {counter}s</p>
                <div className='call-buttons'>
                  <button className='accept' onClick={() => handleAccept()}>Accept</button>
                  <button className='decline' onClick={() => handleDecline()}>Decline</button>
                </div>
            </div>
        </>
        :
        <></>
      }
      {((typeof call === "object" && call !== null) && calling) && (<CallScreen userData={userData} rtmToken={rtmToken} callType={call?.callType} appId={appId} agoraChannel={agoraChannel} agoraToken={agoraToken} agoraUID={agoraUID} calling={calling} onLeaveCall={onLeaveCall}/>)}
      
    </StyledIncomingCall>
  )
}

export default IncomingCall