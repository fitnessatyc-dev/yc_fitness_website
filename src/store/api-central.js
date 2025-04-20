import { endpoint as API } from "../../constant/endpoint";
export async function  sendAPI(endpoint, entry, data,postStyle,socket,formData) {

  // let myHeaders = new Headers()
  // myHeaders.append('Content-Type', 'application/json')

  // let rawlist = JSON.stringify({
  //   "jsonrpc":"2.0"
  // })
  // let reqOption = {
  //   method: 'POST',
  //   headers:myHeaders,
  //   body:rawlist,
  //   redirect:'follow'
  // }
  // fetch('http://159.223.74.41:8069/old/api/model/bank.information/list',reqOption)
  // .then((res)=>res.text())
  // .then((res)=>console.log(res,'res'))
  // .catch((err)=>console.log(err,'err'))



console.log('data :>> ', data, API[endpoint]);
let api;
if(socket){
  api = `/${API[endpoint]}`
}else{
  api = `/v2/api/${API[endpoint]}`
}
if(postStyle){
  api = `${api}${postStyle}`
  console.log('postStyle :>> ', postStyle,api);
}
console.log('api :>> ', api);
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

    console.log('request headers' , headers)
    console.log('is formdata' , formData)
  
    const token = localStorage.getItem('token')
    token && [headers.Authorization = `Bearer ${token}`]
    console.log('body :>> ', formData === true ? finalObj.get("ufile") : finalObj);
    if(entry === "GET"){
      return await fetch(`${api}`, {
        method: entry,
        
        credentials: 'same-origin',
        headers : headers,
        body: formData === true ? finalObj : JSON.stringify(finalObj)
      }).then(async(response)=>{
        console.log('response.headers :>> ', response.headers.get('Content-Type'));
        let data
        if(response.headers.get('Content-Type').includes("image")){
          // const blobtemp = await response.blob()
          // data = URL.createObjectURL(blobtemp);
          // data = await response.json();
          console.log("attachment",response.url)
          data = response
        }else{

           data = await response.json();
        }
        console.log('data response:>> ', data);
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
        console.log('response.headers :>> ', response.headers.get('Content-Type'));
        const data = await response.json();
        console.log('data response:>> ', data);
        return data
      }).catch(async(err)=>{
        console.log('err :>> ', err);
        return {result:'Odoo Error'}
      })
    }
}