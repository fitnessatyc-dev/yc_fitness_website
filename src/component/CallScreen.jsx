import React, { useEffect, useState } from 'react'
import { RTM } from "agora-rtm-sdk";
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
  useRemoteAudioTracks,
  LocalAudioTrack,
} from "agora-rtc-react";
import { clearActiveCall, clearIncomingCall, setActiveCall, setRemoteCount } from "../store/call/callSlice";
import { useDispatch, useSelector } from 'react-redux';
import { BsFillMicMuteFill } from 'react-icons/bs';
import CallCover from "../../assets/call-cover.png"

const CallScreen = ({appId, agoraChannel, agoraToken, agoraUID, calling, onLeaveCall, callType, rtmToken, userData}) => {
    const RTCclient = useRTCClient()
    const isConnected = useIsConnected();
    const dispatch = useDispatch();

    useJoin({appid: appId, channel: agoraChannel, token: agoraToken ? agoraToken : null, uid : agoraUID}, calling);
    //local user
    const [micOn, setMic] = useState(false);
    const [cameraOn, setCamera] = useState(false);
    const { localMicrophoneTrack } = useLocalMicrophoneTrack(micOn);
    const { localCameraTrack } = useLocalCameraTrack(cameraOn);
    usePublish([localMicrophoneTrack, localCameraTrack]);
    //remote users
    const remoteUsers = useRemoteUsers();
    // const { audioTracks } = useRemoteAudioTracks(remoteUsers);

    // audioTracks.forEach((track) => track.play());

    const [usernames, setUsernames] = useState({});
    const [rtmClient, setRtmClient] = useState(null);

    const incomingCall = useSelector((state) => state.call.incoming);
    const activeCall = useSelector((state) => state.call.activeCall);

    const [openDropdown, setOpenDropdown] = useState(null); 

    const handleLeaveCall = async () => {
      try {
        // RTCclient.unpublish([localMicrophoneTrack, localCameraTrack]);
        // Stop and release microphone track
        if (localMicrophoneTrack) {
          localMicrophoneTrack.stop();
          localMicrophoneTrack.close();
        }

        // Stop and release camera track
        if (localCameraTrack) {
          localCameraTrack.stop();
          localCameraTrack.close();
        }
        
        RTCclient.leave();

        // Reset hook state so new call recreates tracks
        setMic(false);
        setCamera(false);

        onLeaveCall();
      } catch (err) {
        console.error("Error leaving call:", err);
      }
    };

    useEffect(() => {
      const handleUserJoined = (user) => {
        
        dispatch(setRemoteCount(RTCclient.remoteUsers.length));
      };

      const handleUserLeft = (user) => {
        
        const total = RTCclient.remoteUsers.length; // still accurate
        dispatch(setRemoteCount(total));

        if (total === 0) {
          console.log("Only you left, leaving call...");
          handleLeaveCall();
        }
      };

      RTCclient.on("user-joined", handleUserJoined);
      RTCclient.on("user-left", handleUserLeft);

      return () => {
        RTCclient.off("user-joined", handleUserJoined);
        RTCclient.off("user-left", handleUserLeft);
      };
    }, [RTCclient]);

    // RTM Setup
    useEffect(() => {
    let client;

    const setupRTM = async () => {
        try {
            
            client = new RTM(appId, `UserId : ${agoraUID}`); 
            await client.login({ token: rtmToken }); 

            


            setRtmClient(client);
        } catch (err) {
        console.error("RTM setup error:", err);
        }
    };

    if (appId && agoraUID) {
        
        setupRTM();
    }

    return () => {
        client?.logout();
    };
    }, [appId, agoraUID, userData?.name, agoraToken]);

    useEffect(() => {

      const sendRTMmessage = async () => {
        const message = `USERNAME:${userData.partner_id}:${userData.name}`;
        try {
          const result = await rtmClient.publish(agoraChannel, message);
          
        } catch (status) {
          console.log(status);
        }
      }

      const listenToRTM = async () => {
        try {
          const result = await rtmClient.subscribe(agoraChannel);
         
        } catch (status) {
          console.log(status);
        }finally{
          rtmClient.addEventListener("message", event => {
            
             const msg = event.message;
              console.log("Received RTM message:", msg);

              if (msg.startsWith("USERNAME:")) {
                const parts = msg.split(":");
                const id = parts[1];
                const userName = parts[2];

                if (id && userName) {
                  const userData = {
                    id,
                    userName,
                  };
                 
                  setUsernames(prev => ({ ...prev, [id]: userName }));
                }
              }
          });
        }
      }

      if(rtmClient){
        sendRTMmessage()
        listenToRTM()

      }
        
    }, [rtmClient, remoteUsers]);



    useEffect(() => {
        if(incomingCall?.call_type === "audio" || activeCall?.type === "audio"){
            setCamera(false)
            setMic(true)
        }else if(incomingCall?.call_type === "video" || activeCall?.type === "video"){
            setCamera(true)
            setMic(true)
        }
    } ,[callType])

    // const handleToggleMic = async () => {
    //   if (localMicrophoneTrack) {
    //     await localMicrophoneTrack.setEnabled(!micOn); // turn track on/off
    //   }
    //   setMic((prev) => !prev); // update UI state
    // };

    useEffect(() => {
    if(!incomingCall && !activeCall){
      setCamera(false)
      setMic(false)
    }
    console.log("calls log", incomingCall, activeCall)
    } , [incomingCall, activeCall])

   

    const [pinnedUserUid, setPinnedUserUid] = useState(null);
  return (
    <>
      {isConnected && (
        <div className="room">
          

          <div className={`user-list ${pinnedUserUid && pinnedUserUid !== "" && "pinned"}`}>
              <div className={`user ${pinnedUserUid === agoraUID  ? "pinned" : ""}`}>
                <LocalUser
                  audioTrack={localMicrophoneTrack}
                  cameraOn={cameraOn}
                  micOn={micOn}
                  videoTrack={localCameraTrack}
                  playAudio={false}
                  playVideo={cameraOn}
                  cover={CallCover}
                >
                  <span className="user-name">You</span>
                  {!micOn && <BsFillMicMuteFill className="muted-icon" />}
                  {pinnedUserUid === agoraUID  ? (
                    <button className='pin-button local' onClick={() => setPinnedUserUid(null)}>❌</button>
                  ) : (
                    <button className='pin-button local' onClick={() => setPinnedUserUid(agoraUID)}>📌</button>
                  )}
                </LocalUser>
              </div>
            {remoteUsers.map((user) => (
              
              <div className={`user ${pinnedUserUid === user.uid && "pinned"}`} key={user.uid}>

                <RemoteUser user={user} cover={CallCover}>
                  {!user.hasAudio && (
                    <BsFillMicMuteFill className="remote-muted-icon"/>
                  )}
                  <span className="user-name flex items-center justify-between">
                    <span className='user-name-text'>{usernames[user.uid] || user.uid}</span>

                    <div className="relative">
                      {/* 3-dot menu button */}
                      <button
                        className="text-xl px-2"
                        onClick={() =>
                          setOpenDropdown((prev) => (prev === user.uid ? null : user.uid))
                        }
                      >
                        ⋮
                      </button>

                      {/* Dropdown */}
                      {openDropdown === user.uid && (
                        <div className="call-request-box ">
                          <button
                            className="block"
                            onClick={() => {
                              setOpenDropdown(null);
                              console.log("Request to mute:", user.uid);
                              
                            }}
                          >
                            Request to Mute
                          </button>
                          <button
                            className="block"
                            onClick={() => {
                              setOpenDropdown(null);
                              console.log("Request to close video:", user.uid);
                              
                            }}
                          >
                            Request to Close Video
                          </button>
                        </div>
                      )}
                    </div>

                    
                    
                  </span>
                </RemoteUser>

                {pinnedUserUid === user.uid ? (
                      <button className='pin-button' onClick={() => setPinnedUserUid(null)}>❌</button>
                    ) : <button className='pin-button' onClick={() => setPinnedUserUid(user.uid)}>📌</button>
                    }
              </div>
              
            ))}
          </div>
        </div>
      )}

      {isConnected && (
        <div className="control">
          <div className="left-control">
            <button className="btn" onClick={() => setMic((prev) => !prev)}>
              <i className={`i-microphone ${!micOn ? "off" : ""}`} />
            </button>
            {
              (incomingCall?.call_type === "video" || activeCall?.type === "video") && <button className="btn" onClick={() => setCamera((a) => !a)}>
              <i className={`i-camera ${!cameraOn ? "off" : ""}`} />
            </button>
            }
            
          </div>
          <button
            className={`btn btn-phone ${calling ? "btn-phone-active" : ""}`}
            onClick={() => {
              handleLeaveCall();
            }}
          >
            {calling ? <i className="i-phone-hangup" /> : <i className="i-mdi-phone" />}
          </button>
        </div>
      )}
    </>
  );
}

export default CallScreen