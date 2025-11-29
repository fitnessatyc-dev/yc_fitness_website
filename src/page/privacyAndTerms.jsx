import { useState, useLayoutEffect, useEffect } from "react";
import { useDispatch } from "react-redux";
import { StaticData } from "../store";
import { useLocation, useParams } from "react-router-dom";
import { StyledPrivacyAndTerms } from "../theme";
import { useTheme } from "styled-components";


const PrivacyAndTerms = ({from})=>{
const params = useParams()
const location = useLocation()
const dispatch = useDispatch()    
const [header,setHeader]=useState('')
const [data,setData]= useState([])
const theme = useTheme();

const CallApi = async ()=>{
    
    const obj = {
        "filters": `[('type','=', '${location.pathname === '/app/privacy_policy' ? 'privacy_policy' : 'term_condition'}' )]`
    }
    const res = await dispatch(StaticData(obj))
    setData(res.payload.data.results[0])
}
    console.log('location',location)

    useEffect(()=>{
    CallApi()
    },[location.pathname])

    return(
        <StyledPrivacyAndTerms>
        <div 
        style={{color: theme.textColor}}
        dangerouslySetInnerHTML={{__html:data.name}}
        />
        </StyledPrivacyAndTerms>
    )
    
}

export {PrivacyAndTerms}