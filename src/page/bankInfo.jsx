import React, { useEffect, useState } from 'react';
import { Form } from 'react-router-dom';
// import { userLogin } from '../store/auth/authSlice';
import { BankInfo, userLogin, userRegister } from '../store';
import { useDispatch,useSelector } from 'react-redux';

export async function bankInfoLoader(){
  // console.log('data :>> ', data);
  return null
}

export default function BankInfoPage() {
  const user = useSelector((state)=>state.auth)
  const dispatch = useDispatch()
  const [result,setResult] = useState([])

  useEffect(()=>{
    async function CallBankInfo(){
      const result =await dispatch(BankInfo())
      console.log('result :>> ', result);
    }
    CallBankInfo()
  },[])
  return (
    <div className="App">
    <h1>Bank Info</h1>
  </div>
  );
}