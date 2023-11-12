import { useState, useEffect, useLayoutEffect } from 'react'
import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { TextCom } from "./TextCom"
import { CheckMediaWidth } from './CheckMediaWidth'
const PageHeader = ({ text, header }) => {


  return (
    <>
      <div className={`container-fluid d-flex justify-content-between align-items-center ${CheckMediaWidth() ? 'mb-3' : 'mb-5'}`}>
        <TextCom color={'#D4AF37'} size={24}>{header ? header : 'YC Fitness'}</TextCom>
        <div className="d-flex justify-content-center align-items-center gap-2">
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