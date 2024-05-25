import { endpoint as API } from "../../constant/endpoint";
export async function sendAPI(endpoint, entry, data,postStyle,socket) {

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



console.log('data :>> ', data);
let api;
if(socket){
  api = `/api/${API[endpoint]}`
}else{
  api = `/v2/api/${API[endpoint]}`
}
if(postStyle){
  console.log('postStyle :>> ', postStyle);
  api = `${api}${postStyle}`
}
console.log('api :>> ', api);
/////////////////////Code///////////////////////////

  const finalObj = { "jsonrpc": "2.0", params:data !==null ? {...data} :{}}
  // try {
    let  headers = {
      'Content-Type': 'application/json',
      "Access-Control-Allow-Origin":'*',
      "Access-Control-Allow-Headers": "X-Requested-With",
      "Access-Control-Allow-Methods": "PUT,GET,POST"
    }
    const token = localStorage.getItem('token')
    token && [headers.Authorization = `Bearer ${token}`]
    return await fetch(`${api}`, {
      method: entry,
      
      credentials: 'same-origin',
      headers,
      
      body: JSON.stringify(finalObj)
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