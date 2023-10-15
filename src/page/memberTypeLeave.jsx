import React, { useEffect, useState } from 'react';
import { Form } from 'react-router-dom';
// import { userLogin } from '../store/auth/authSlice';
import { userLogin, userRegister } from '../store';
import { useDispatch,useSelector } from 'react-redux';
export default function MemberTypeLeave() {
  const user = useSelector((state)=>state.auth)
  const dispatch = useDispatch()
  const [formData, setFormData] = useState({
    name:'',
    login: '',
    password: '',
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
    const hello =await dispatch(userRegister(formData));
  console.log('user :>> ', user);

    console.log('hello :>> ', hello);
    // dispatch(userLogin(formData)).then((res)=>{

    //   console.log('Form submitted with data:', res);
    // })
    // You can add your login logic here
  };
  return (
    <div className="App">
    <h1>Register</h1>
    <Form onSubmit={handleSubmit}>
    <div>
        <label htmlFor="name">Name</label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleInputChange}
        />
      </div>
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
      <button type="submit">register</button>
    </Form>
  </div>
  );
}