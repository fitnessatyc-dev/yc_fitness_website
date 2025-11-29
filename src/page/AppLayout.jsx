// AppLayout.jsx
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import IncomingCall from "../component/IncomingCall";
import CallListener from '../component/CallListener';
import { clearIncomingCall } from '../store/call/callSlice';
import { useEffect } from 'react';

const AppLayout = ({ children }) => {
  const location = useLocation();
  
  const isAuthPage = ["/", "/login", "/register", "/forgot-password"].includes(location.pathname);
  const checkLoggedIn = localStorage.getItem('token');

  const dispatch = useDispatch()

  dispatch(clearIncomingCall())

  useEffect(() => {
    const unlockAudio = () => {
      const audio = new Audio("../../assets/ringtone.mp3");
      audio.muted = true;
      audio.play().catch(() => {});
      audio.pause();
      window.removeEventListener("click", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);
    console.log("app layout")
  }, []);

  return (
    <>
      {/* {(checkLoggedIn !== null && !isAuthPage) && (
        // <IncomingCall
        // from={incomingCall.from}
        // onAccept={handleAccept}
        // onDecline={handleDecline}
        // />
      )} */}
      {!isAuthPage && <CallListener />}
      {!isAuthPage && <IncomingCall />}
      {children}
    </>
  );
};

export default AppLayout;
