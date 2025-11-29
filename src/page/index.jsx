import React, { useEffect, useState } from 'react';
import { Form } from 'react-router-dom';
// import { userLogin } from '../store/auth/authSlice';
import { userLogin } from '../store';
import { useDispatch,useSelector } from 'react-redux';

import YCBanner from '../../assets/ycbanner.jpeg'
import { StyledHome } from '../theme';
import { TextCom } from '../component/TextCom';
import { getTokenFun } from '../firebase';
import { useTheme } from 'styled-components';


export default function Index() {
  const user = useSelector((state)=>state.auth)
  const dispatch = useDispatch()
  const [isTokenFound, setTokenFound] = useState(false);
  const theme = useTheme();

  const [formData, setFormData] = useState({
    login: 'waiyan',
    password: 'waiyan',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  const handleSubmit =async (e) => {
    e.preventDefault();
    const hello =await dispatch(userLogin(formData));
    console.log('hello :>> ', hello);
    // dispatch(userLogin(formData)).then((res)=>{

    //   console.log('Form submitted with data:', res);
    // })
    // You can add your login logic here
  };

  useEffect(() => {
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
  },[])
  return (
    <>
    {/* <IncomingCall /> */}
    <StyledHome>
      <div className='position-relative'>
      <img src={YCBanner} alt="" className='img-fluid' width='100%'/>
      <div className="bg-color">
      <div className="middle-text">
        <TextCom fontfamily='Times New Roman' color={theme.primary} size='90'>
          YC
        </TextCom>
        <TextCom fontfamily='Italianno' color={theme.primary} size='90'>
          Fitness
        </TextCom>
      </div>
      </div>
      </div>
      {/* <Button variant="primary">Primary</Button> */}
    {/* <h1>Login</h1> */}
    {/* <Form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="login">Username</label>
        <input
          type="text"
          id="login"
          name="login"
          value={formData.login}
          onChange={handleInputChange}
        />
      </div>
      <div>
        <label htmlFor="password">Password</label>
        <input
          type="password"
          id="password"
          name="password"
          value={formData.password}
          onChange={handleInputChange}
        />
      </div>
      <button type="submit">Login</button>
    </Form> */}
  </StyledHome>
  </>
  );
}