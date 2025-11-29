import React, { useEffect, useState } from 'react';
import { Form, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BsFillTelephoneFill, BsKeyFill } from 'react-icons/bs'
import { TbLogin } from 'react-icons/tb'
import { MdCancel } from 'react-icons/md'

import YCBanner from '../../assets/ycbanner.jpeg'
import { StyledLogin } from '../theme';
import { GetUser, forgotPassword, otpValidate, userLogin } from '../store';
import { TextCom, ButtonCom } from '../component';

import 'intl-tel-input/build/css/intlTelInput.css'
import intlTelInput from 'intl-tel-input';
import { AiOutlineMail } from 'react-icons/ai';
import Swal from 'sweetalert2';
import { useTheme } from 'styled-components';

export default function ForgotPassword() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    forgotPassword: "",
    setNewpassword: "",
    otp: ""
  })
  const theme = useTheme();
  const [registerWith, setRegisterWith] = useState('phone')
  const [checkForgotOrResetPass, setCheckForgotOrResetPass] = useState(true);
  const [apiCall, setapiCall] = useState(false)
  const [result, setResult] = useState({
    status: null, showHide: false, message: null
  })

  const validatePassword = (password) => {
    const passwordCriteria = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])[A-Za-z\d!@#$%^&*(),.?":{}|<>]{8,}$/;
  
    // if (password !== confirmPassword) {
    //   return { isValid: false, message: "Passwords do not match." };
    // }
  
    if (!passwordCriteria.test(password)) {
      return {
        isValid: false,
        message: "Password must be at least 8 characters long, contain at least one uppercase letter, one number, and one special character.",
      };
    }
  
    return { isValid: true, message: "Password is valid." };
  }

  const HandleInputChange = (e) => {
    const data = e.target
    setFormData({ ...formData, [data.name]: data.value })
  }
  const HandleLogin = async () => {
    setapiCall(true)
    let res;
    console.log(formData)
    if (checkForgotOrResetPass) {
      let obj
      if(registerWith === "phone"){
        obj = { phone: formData.forgotPassword }

      }else{
        obj = { email: formData.forgotPassword }
      }

      res = await dispatch(forgotPassword(obj))
    } else {
      const result = validatePassword(formData.setNewpassword);
      if (result.isValid){
        const obj = { otp: formData.otp, forget_pwd: formData.setNewpassword }
        res = await dispatch(otpValidate(obj))
      }else{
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

    console.log('res :>> ', res);



    setapiCall(false)


    if (res.payload === undefined || res.payload.isFullFilled === false) {
      setResult({ status: false, showHide: true, message: res.payload.message })
    }
    else {
      if (checkForgotOrResetPass == false && res.payload.isFullFilled === true) return navigate('/login', { state: 'Password Successfully Changed.' })

      setResult({ status: true, showHide: true, message: `${res.payload.message} OTP is ${res.payload.data.otp}` })
      setCheckForgotOrResetPass(false)
    }




    setFormData({ forgotPassword: "", setNewpassword: "", otp: "" })
    setTimeout(() => {
      setResult({ status: null, showHide: false, message: null });

    }, 2500)
  }

  let iti
  useEffect(() => {
    setFormData({ forgotPassword: "", setNewpassword: "", otp: "" })
    const input = document.querySelector("#forgotPassword");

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
        forgotPassword: iti.getNumber()
      }));
    });

    // Cleanup function to destroy intlTelInput instance when component unmounts
    return () => {
      if (iti) iti.destroy();
    };
  }
  },[checkForgotOrResetPass, registerWith])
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
              <TextCom align='center' fontfamily='Times New Roman' color={theme.primary} size='30' className={'mb-4'}>
                Forgot Password
              </TextCom>
              <div className='d-flex justify-content-center align-items-center gap-4 mb-3'>
                <div onClick={() => setRegisterWith('phone')} className='cursor-pointer p-2 rounded' style={registerWith === 'phone' ? {backgroundColor : theme.primary,color : "black"} : {color : 'white'}}>
                  Reset with Phone
                </div>
                <div onClick={() => setRegisterWith('email')} className='cursor-pointer p-2 rounded' style={registerWith === 'email' ? {backgroundColor : theme.primary,color : "black"} : {color : 'white'}}>
                  Reset with Email
                </div>
              </div>
              {
                !checkForgotOrResetPass &&
                <div className='input-style'>
                  <input
                    type="text"
                    id='otp'
                    name='otp'
                    placeholder='OTP Code'
                    value={formData.otp}
                    onChange={(e) => HandleInputChange(e)}
                  />
                </div>
              }
              {
                registerWith === "phone" && <div className='input-style'>
                <input
                  type="text"
                  id={checkForgotOrResetPass ? `forgotPassword` : 'setNewpassword'}
                  name={checkForgotOrResetPass ? `forgotPassword` : 'setNewpassword'}
                  placeholder={checkForgotOrResetPass ? 'Phone Number' : 'Set New Password'}
                  value={checkForgotOrResetPass ? formData.forgotPassword : formData.setNewpassword}
                  onChange={(e) => HandleInputChange(e)}
                />

              </div>
              }
              {
                registerWith === "email" && <div className={`input-style ${apiCall && 'pe-none opacity-75'}`}>
                  
                {checkForgotOrResetPass && <AiOutlineMail size={23} />}
                <input
                  type="email"
                  id="email"
                  name={checkForgotOrResetPass ? `forgotPassword` : 'setNewpassword'}
                  placeholder={checkForgotOrResetPass ? 'Email' : 'Set New Password'}
                  value={checkForgotOrResetPass ? formData.forgotPassword : formData.setNewpassword}
                  required
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
              }
              
              <div className="d-flex justify-content-center align-items-center gap-3">
                <ButtonCom icon={<TbLogin size={20} />} className={'p-1'} onClick={() => HandleLogin()}>{checkForgotOrResetPass ? 'Request OTP' : 'Submit'}</ButtonCom>
                <div className="actionButton">
                  <Link to={'/login'}>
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