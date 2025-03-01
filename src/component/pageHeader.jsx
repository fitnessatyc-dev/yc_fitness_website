import { useState, useEffect, useLayoutEffect } from 'react'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { TextCom } from "./TextCom"
import { CheckMediaWidth } from './CheckMediaWidth'
import { callGroupChatID } from '../store/chat/chatSlice'
import { useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
const PageHeader = ({ text, header }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const supportChat = async () => {
    const obj = {
      model: "mail.channel",
        method: "channel_get",
        args: {},
        path:"res.partner/im_search",
        kwargs:{
            support_team : true
        }
    }
    const res = await dispatch(callGroupChatID(obj))
    console.log("support" , res)
    if(res.meta.requestStatus === 'fulfilled' && res.payload.id){
      navigate(`/message/${res.payload.id}`)
    }
  }

  return (
    <>
      <div className={`container-fluid d-flex justify-content-between align-items-center ${CheckMediaWidth() ? 'mb-3' : 'mb-5'}`}>
        <TextCom color={'#D4AF37'} size={24}>{header ? header : 'YC Fitness'}</TextCom>
        <div onClick={() => supportChat()} className="d-flex justify-content-center align-items-center gap-2 cursor-pointer">
          <TextCom color={'#D4AF37'}>Support</TextCom>
          <div className="d-flex justify-content-center align-items-center"
            style={{ backgroundColor: '#D4AF37', width: '30px', height: '30px', padding: '5px', borderRadius: '50%' }}>
            <TfiHeadphoneAlt />
          </div>
        </div>
      </div>
      {
        text &&
        <div className="container-fluid">
          <TextCom color={'#D4AF37'} className={'fw-bold'}>{text}</TextCom>
        </div>
      }
    </>
  )

}

export { PageHeader }