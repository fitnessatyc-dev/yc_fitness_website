import { endpoint as API } from "../../constant/endpoint";
export async function  sendAPI(endpoint, entry, data,postStyle,socket,formData) {

let api;
if(socket){
  api = `/${API[endpoint]}`
}else{
  api = `/v2/api/${API[endpoint]}`
}
if(postStyle){
  api = `${api}${postStyle}`
}

/////////////////////Code///////////////////////////
var finalObj
if(formData === true){
  finalObj = data !==null ? data : {}
}else{

  finalObj = { "jsonrpc": "2.0", params:data !==null ? {...data} :{}}
}
  
  // try {
  let headers
  if(formData === true){
    headers = {
      'Content-Type': 'multipart/form-data',
      "Access-Control-Allow-Origin":'*',
      "Access-Control-Allow-Headers": "X-Requested-With",
      "Access-Control-Allow-Methods": "PUT,GET,POST"
    }
  }else{

    headers = {
      'Content-Type': 'application/json',
      "Access-Control-Allow-Origin":'*',
      "Access-Control-Allow-Headers": "X-Requested-With",
      "Access-Control-Allow-Methods": "PUT,GET,POST"
    }
  }

  
    const token = localStorage.getItem('token')
    token && [headers.Authorization = `Bearer ${token}`]
    
    if(entry === "GET"){
      return await fetch(`${api}`, {
        method: entry,
        credentials: 'same-origin',
        headers : headers,
        body: formData === true ? finalObj : JSON.stringify(finalObj)
      }).then(async(response)=>{
        
        let data
        if(response.headers.get('Content-Type').includes("image")){
          
          data = response
        }else{

           data = await response.json();
        }
        
        return data
      }).catch(async(err)=>{
        console.log('err :>> ', err);
        return {result:'Odoo Error'}
      })
    }else{
      return await fetch(`${api}`, {
        method: entry,
        
        credentials: 'same-origin',
        headers : headers,
        
        body: formData === true ? finalObj : JSON.stringify(finalObj)
      }).then(async(response)=>{
  
        const data = await response.json();
        
        return data
      }).catch(async(err)=>{
        console.log('err :>> ', err);
        return {result:'Odoo Error'}
      })
    }
}