import React, { useEffect, useLayoutEffect, useState } from 'react';
import { Form, Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { BsFillTelephoneFill, BsKeyFill } from 'react-icons/bs'
import { TbLogin } from 'react-icons/tb'
import { MdCancel } from 'react-icons/md'

import YCBanner from '../../assets/ycbanner.jpeg'
import { StyledLogin } from '../theme';
import { GetUser, userLogin } from '../store';
import { TextCom, ButtonCom } from '../component';

export default function Login() {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: "",
    password: ""
  })
  const [apiCall, setapiCall] = useState(false)
  const [result, setResult] = useState({
    status: null, showHide: false, message: null
  })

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
    const res = await dispatch(userLogin(formData))
    console.log('res :>> ', res);
    setapiCall(false)
    if (res.payload === undefined || res.payload.success === false) {
      setResult({ status: false, showHide: true, message: 'Username or Password was wrong!' })
    } else {
      console.log('res.payload.data', res.payload.data)
      await dispatch(GetUser(res.payload.data.user.id))
      setResult({ status: true, showHide: true, message: 'Login SuccessFull!' })
      navigate('/app', { state: { message: `${formData.phone} Logged In` } })
    }
    setTimeout(() => {
      setResult({ status: null, showHide: false, message: null })

    }, 1500)
  }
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
              <div className='input-style'>
                <BsFillTelephoneFill size={23} />
                <input
                  type="text"
                  id="phone"
                  name="phone"
                  placeholder='Phone Number'
                  onChange={(e) => HandleInputChange(e)}
                />
              </div>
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
      {/* <Button variant="primary">Primary</Button> */}
      {/* <h1>Login</h1> */}

    </StyledLogin>
  )
}