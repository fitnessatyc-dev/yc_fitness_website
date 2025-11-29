import { clearActiveCall, clearIncomingCall, clearRemoteCount } from "../store/call/callSlice";

export const endCall = async (client, dispatch, localMic, localCam,activeCall,incomingCall) => {
  console.log("call listener", activeCall, incomingCall)
  try {
    if (localMic) {
      localMic.stop();
      localMic.close();
    }
    if (localCam) {
      localCam.stop();
      localCam.close();
    }
    await client.leave();
  } catch (err) {
    console.error("Error ending call:", err);
  } finally {
    dispatch(clearActiveCall());
    dispatch(clearIncomingCall());
    dispatch(clearRemoteCount())
  }
};