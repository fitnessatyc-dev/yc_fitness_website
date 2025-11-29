import React, { useEffect, useState } from 'react';
import { Form, Link, redirect, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BsFillTelephoneFill, BsKeyFill } from 'react-icons/bs'
import { TbLogin } from 'react-icons/tb'
import { MdCancel, MdPassword } from 'react-icons/md'
import { AiOutlineUser, AiOutlineMail } from 'react-icons/ai'
import { PiAddressBookLight } from 'react-icons/pi'
import YCBanner from '../../assets/ycbanner.jpeg'
import { StyledRegister } from '../theme';
import { GetUser, userLogin, userOtp, userRegister } from '../store';
import { TextCom, ButtonCom } from '../component';
import SignUp from '../../assets/signup.svg'
import 'intl-tel-input/build/css/intlTelInput.css'
import intlTelInput from 'intl-tel-input';
import { getTokenFun } from '../firebase';
import Swal from 'sweetalert2';
import { useTheme } from 'styled-components';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    login: "",
    name: "",
    password: "",
    confirm_password: "",
    email: "",
    address: "",
    otp: "",
    voip_token: "",
    device_info: "android"
  })
  const theme = useTheme();
  const [apiCall, setapiCall] = useState(false)
  const [downtime, setDownTime] = useState('');
  const [otpText, setOtpText] = useState('GET OTP');
  const [result, setResult] = useState({
    status: null, showHide: false, message: null
  })
  const [registerWith, setRegisterWith] = useState('phone')
  const [firebaseToken, setFirebaseToken] = useState("")
  const [isTokenFound, setTokenFound] = useState(false);
  let iti
  useEffect(() => {
    const input = document.querySelector("#login");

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
          login: iti.getNumber()
        }));
      });
    }
    

    // Cleanup function to destroy intlTelInput instance when component unmounts
    // return () => {
    //   if (iti) iti.destroy();
    // };
  },[registerWith])
  
  useEffect(() => {
    downtime !== '' && CounterText(downtime)
  }, [downtime])
  const HandleInputChange = (e) => {
    const data = e.target
    setFormData({ ...formData, [data.name]: data.value })
  }
  const validatePassword = (password, confirmPassword) => {
    const passwordCriteria = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
  
    if (password !== confirmPassword) {
      return { isValid: false, message: "Passwords do not match." };
    }
  
    if (!passwordCriteria.test(password)) {
      return {
        isValid: false,
        message: "Password must be at least 8 characters long, contain at least one uppercase letter, one number, and one special character.",
      };
    }
  
    return { isValid: true, message: "Password is valid." };
  }
  const HandleRegister = async () => {
    
    
    const obj = formData
    delete obj.otp
    if(registerWith === "phone"){
      obj.email = ''
    }else{
      obj.login = ''
    }
    console.log(obj)
    // HandleLogin()
    const result = validatePassword(obj.password, obj.confirm_password);
    if (result.isValid) {
      downtime === '' ? setDownTime(3) : setDownTime((prev) => prev + 10)
      setapiCall(true)
      const res = await dispatch(userRegister(obj))
      console.log('res regis:>> ', res);
      if (res.payload.isFullFilled) {
        setResult({ status: true, showHide: true, message: `Otp sent! Please verify your account is "${res.payload.data.otp}"` })
      } else {
        setapiCall(false)
        setResult({ status: false, showHide: true, message: res.payload.message })
        setTimeout(() => {
          setResult({ status: null, showHide: false, message: null })
        }, 5000)
      }
    } else {
      // setResult({ status: false, showHide: true, message: result.message })
      // setTimeout(() => {
      //   setResult({ status: null, showHide: false, message: null })
      // }, 5000)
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
        icon: "error",
        title: result.message
      });
    }
    
  }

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
        setFirebaseToken( fireBaseToken )
      }
      console.log('hello world')
    }, [])

  const HandleLogin = async () => {
      // console.log('object');
      // setapiCall(true)
  
      // console.log(formData)
      // const obj = formData
      // if(registerWith === "phone"){
      //   delete obj.email
      // }else{
      //   delete obj.phone
      // }
      // console.log(obj)
      let obj = {
        phone: "",
        password: formData.password,
        firebase_token: firebaseToken,
        voip_token: "",
        device_info: "android"
      }
      if(registerWith === "phone"){
        obj.phone = formData.login
      }else{
        obj.phone = formData.email
      }
      
      const res = await dispatch(userLogin(obj))
      if (res.payload === undefined || !res.payload.message  || res.payload.success === false) {
        setResult({ status: false, showHide: true, message: 'Username or Password was wrong!' })
      } else {
        console.log('res.payload.data', res.payload.data)
        await dispatch(GetUser(res.payload.data?.user?.id || res.payload.data?.data?.user?.id))
        setResult({ status: true, showHide: true, message: 'Login SuccessFull!' })
        navigate('/app', { state: { message: `${obj.phone} Logged In` } })
      }
      setTimeout(() => {
        setResult({ status: null, showHide: false, message: null })
  
      }, 1500)
    }

  function CounterText(value) {
    console.log('value :>> ', value);
    setOtpText(value)
    let time = value;
    let timer;
    timer = setInterval(() => {
      time = Number(time) - 1;
      time === 0 ? setOtpText(`GET OTP`) : setOtpText(`${time}s`)
      if (time === 0) [clearInterval(timer), timer = null]
    }, 1000)

  }
  const CheckOTPwithRegister = async () => {
    
    const obj = {
      otp: formData.otp
    }
    const res = await dispatch(userOtp(obj))
    console.log('res register=== :>> ', res);
    if (res.payload.isFullFilled) {
      // redirect('/app/home')
      // navigate('/app',{state:{message:`${formData.name} Registration Successfullly!`}})
      HandleLogin()
      // setResult({ status: true, showHide: true, message: 'Registe' })
    } else {
      // setapiCall(false)
      setResult({ status: false, showHide: true, message: res.payload.message })
    }
    setTimeout(() => {
      setResult({ status: null, showHide: false, message: null })
    }, 1500)

    console.log('res :>> ', res);
  }
  return (
    <StyledRegister>
      <div className='position-relative'>
        <img src={YCBanner} alt="" className='img-fluid' width='100%' />
        <div className={`bg-color`}>
          {
            result.showHide &&
            <div class={`alert ${result.status ? 'alert-success' : 'alert-danger'} position-absolute top-0 left-0`} role="alert">
              {result.message}
            </div>
          }
          <div className="middle-text">
            <div className='form-style'>
              <TextCom align='center' fontfamily='Times New Roman' color={theme.primary} size='30' className={'mb-4'}>
                Register
              </TextCom>
              <div className='d-flex justify-content-center align-items-center gap-4 mb-3'>
                <div onClick={() => setRegisterWith('phone')} className='cursor-pointer p-2 rounded' style={registerWith === 'phone' ? {backgroundColor : theme.primary,color : "black"} : {color : 'white'}}>
                  Register with Phone
                </div>
                <div onClick={() => setRegisterWith('email')} className='cursor-pointer p-2 rounded' style={registerWith === 'email' ? {backgroundColor : theme.primary,color : "black"} : {color : 'white'}}>
                  Register with Email
                </div>
              </div>
              <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                <AiOutlineUser size={23} />
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder='Name'
                  required

                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              {
                registerWith === "phone" && <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                {/* <BsFillTelephoneFill size={23} /> */}
                <input
                  type="text"
                  id="login"
                  name="login"
                  placeholder=''
                  required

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
                  name="email"
                  placeholder='Email'
                  required
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              }
              
              <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                <PiAddressBookLight size={23} />
                <input
                  type="text"
                  id="address"
                  name="address"
                  placeholder='Address'
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                <BsKeyFill size={23} />
                <input
                  type="password"
                  id="password"
                  name="password"
                  required
                  placeholder='Password'
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                <MdPassword size={23} />
                <input
                  type="password"
                  id="confirm_password"
                  name="confirm_password"
                  required
                  placeholder='Confirm Password'
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              <div className={`d-flex justify-content-center align-items-start `}>
                <ButtonCom className={`opt-button ${otpText !== 'GET OTP' && 'pe-none opacity-75'}`} onClick={() => HandleRegister()}>{otpText}</ButtonCom>
                <div className={`input-style ${!apiCall && 'pe-none opacity-75'}`}>
                  <input
                    type="text"
                    id="otp"
                    name="otp"
                    placeholder='Enter OTP'
                    onChange={(e) => HandleInputChange(e)}
                  />
                </div>
              </div>
              <div className="d-flex justify-content-center align-items-center gap-3">
                <ButtonCom icon={<img src={SignUp} className="img-fluid" width={20} />} className={`p-1 ${!apiCall && 'pe-none opacity-75'}`} onClick={() => CheckOTPwithRegister()}>Sign Up</ButtonCom>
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
      {/* <Button variant="primary">Primary</Button> */}
      {/* <h1>Login</h1> */}

    </StyledRegister>
  )
}