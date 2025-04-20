import React, { useCallback, useEffect, useLayoutEffect, useState } from 'react';
import { getMessaging, getToken, onMessage } from 'firebase/messaging';
import { Form, Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BsFillTelephoneFill, BsKeyFill } from 'react-icons/bs'
import { TbLogin } from 'react-icons/tb'
import { MdCancel } from 'react-icons/md'
// import { messaging, vapidKey } from '../firebase/firebaseConfig';
import YCBanner from '../../assets/ycbanner.jpeg'
import { StyledLogin } from '../theme';
import { GetUser, userLogin } from '../store';
import { TextCom, ButtonCom } from '../component';
import WebSocketManager from '../component/SocketController';

import 'intl-tel-input/build/css/intlTelInput.css'
import intlTelInput from 'intl-tel-input';
import { getTokenFun } from '../firebase';
import { AiOutlineMail } from 'react-icons/ai';

export default function Login() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  // const webSocketManager = WebSocketManager()
  const [formData, setFormData] = useState({
    phone: "",
    password: "",
    firebase_token: ""
  })
  const [apiCall, setapiCall] = useState(false)
  const [result, setResult] = useState({
    status: null, showHide: false, message: null
  })
  const [isTokenFound, setTokenFound] = useState(false);
  const [registerWith, setRegisterWith] = useState('phone')
  let iti
  useEffect(() => {
    const input = document.querySelector("#phone");

    if(input){
    iti = intlTelInput(input, {
      utilsScript: "https://cdn.jsdelivr.net/npm/intl-tel-input@24.7.0/build/js/utils.js",
      initialCountry: 'mm',
      separateDialCode: true
    });

    input.addEventListener('change', () => {
      console.log(iti.getNumber())
      setFormData((prevFormData) => ({
        ...prevFormData,
        phone: iti.getNumber()
      }));
    });

    // Cleanup function to destroy intlTelInput instance when component unmounts
    return () => {
      if (iti) iti.destroy();
    };
  }
  },[registerWith])
  // function requestPermission() {
  //   console.log('Requesting permission...');
  //   if ("serviceWorker" in navigator) {
  //     navigator.serviceWorker
  //       .register(
  //         import.meta.env.MODE === 'production' ? '/sw.js' : '/dev-sw.js?dev-sw',
  //         { type: import.meta.env.MODE === 'production' ? 'classic' : 'module' }
  //       )
  //       .then((registration) => {
  //         getToken(messaging, {
  //           vapidKey: vapidKey,
  //           serviceWorkerRegistration: registration
  //         })
  //           .then((currentToken) => {
  //             setFormData({ ...formData, firebase_token: currentToken })
  //             console.log('currentToke', currentToken)
  //           });
  //       });
  //   }
  // }
  const requestNoti = () => {
    Notification.requestPermission().then((permission) => {
    if (permission === 'granted') {
        console.log('Notification permission granted.');
        // TODO(developer): Retrieve a registration token for use with FCM.
        // In many cases once an app has been granted notification permission,
        // it should update its UI reflecting this.
        getTokenFun(setTokenFound);
    } else {
        console.log('Unable to get permission to notify.');
    }
    });
  }

  useEffect(() => {
    requestNoti()
    const fireBaseToken = sessionStorage.getItem("yc-firebase-token")
    // console.log("firebase",fireBaseToken)
    if(fireBaseToken){
      // console.log("firebase",fireBaseToken)
      setFormData({ ...formData, firebase_token: fireBaseToken })
    }
    console.log('hello world')
  }, [])
  useLayoutEffect(() => {
    if (location?.state) {
      setResult({ status: true, showHide: true, message: location?.state })
    }
  }, [location])
 


  const HandleInputChange = (e) => {
    const data = e.target
    setFormData({ ...formData, [data.name]: data.value })
  }
  const HandleLogin = async () => {
    console.log('object');
    setapiCall(true)

    console.log(formData)
    const obj = formData
    // if(registerWith === "phone"){
    //   delete obj.email
    // }else{
    //   delete obj.phone
    // }
    console.log(obj)
    const res = await dispatch(userLogin(obj))
    console.log('res :>> ', res);
    setapiCall(false)
    console.log('web start')
    console.log('web end')
    console.log(res,'res...')
    if (res.payload === undefined || !res.payload.message  || res.payload.success === false) {
      setResult({ status: false, showHide: true, message: 'Username or Password was wrong!' })
    } else {
      console.log('res.payload.data', res.payload.data)
      await dispatch(GetUser(res.payload.data?.user?.id || res.payload.data?.data?.user?.id))
      setResult({ status: true, showHide: true, message: 'Login SuccessFull!' })
      navigate('/app', { state: { message: `${formData.phone} Logged In` } })
    }
    setTimeout(() => {
      setResult({ status: null, showHide: false, message: null })

    }, 1500)
  }
  // const messaging = getMessaging();

  // IDs of divs that display registration token UI or request permission UI.
  // const tokenDivId = 'token_div';
  // const permissionDivId = 'permission_div';

  // Handle incoming messages. Called when:
  // - a message is received while the app has focus
  // - the user clicks on an app notification created by a service worker
  //   `messaging.onBackgroundMessage` handler.

  // getToken(messaging, { vapidKey : vapidKey }).then((currentToken) => {
  //   if (currentToken) {
  //     console.log('curr',currentToken)
  //     // Send the token to your server and update the UI if necessary
  //     // ...
  //   } else {
  //     // Show permission request UI
  //     console.log('No registration token available. Request permission to generate one.');
  //     // ...
  //   }
  // }).catch((err) => {
  //   console.log('An error occurred while retrieving token. ', err);
  //   // ...
  // });
  // onMessage(messaging, (payload) => {
  //   console.log('Message received. ', payload);
  //   // Update the UI to include the received message.
  // });
  return (
    <StyledLogin>
      <div className='position-relative'>
      
        <img src={YCBanner} alt="" className='img-fluid' width='100%' />
        <div className={`bg-color ${apiCall && 'pe-none opacity-75'}`}>
          {
            result.showHide &&
            <div class={`alert ${result.status ? 'alert-success' : 'alert-danger'} position-absolute top-0 left-0`} role="alert">
              {result.message}
            </div>
          }
          <div className="middle-text">
            <div className='form-style'>
              <TextCom align='center' fontfamily='Times New Roman' color='#D4AF37' size='30' className={'mb-4'}>
                Login
              </TextCom>
              <div className='d-flex justify-content-center align-items-center gap-4 mb-3'>
                <div onClick={() => setRegisterWith('phone')} className='cursor-pointer p-2 rounded' style={registerWith === 'phone' ? {backgroundColor : '#D4AF37',color : "black"} : {color : 'white'}}>
                  Login with Phone
                </div>
                <div onClick={() => setRegisterWith('email')} className='cursor-pointer p-2 rounded' style={registerWith === 'email' ? {backgroundColor : '#D4AF37',color : "black"} : {color : 'white'}}>
                  Login with Email
                </div>
              </div>
              {
                registerWith === "phone" &&
                <div className='input-style'>
                
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  placeholder=''
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              }
              {
                registerWith === "email" && <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                <AiOutlineMail size={23} />
                <input
                  type="email"
                  id="email"
                  name="phone"
                  placeholder='Email'
                  required
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              }
              
              <div className='input-style'>
                <BsKeyFill size={23} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  placeholder='Password'
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              <Link to={'/forgot-password'} className="d-flex justify-content-start cursor-pointer mb-2">
                <TextCom color='#D4AF37'> <u>Forgot Password ?</u> </TextCom>
              </Link>
              <div className="d-flex justify-content-center align-items-center gap-3">
                <ButtonCom icon={<TbLogin size={20} />} className={'p-1'} onClick={() => HandleLogin()}>Login</ButtonCom>
                <div className="actionButton">
                  <Link to={'/'}>
                    <ButtonCom icon={<MdCancel />} className={'p-1'}>Cancel</ButtonCom>
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    
    </StyledLogin>
  )
}