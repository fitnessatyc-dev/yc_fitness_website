import React,{ useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import ImageUploading from 'react-images-uploading';

const FeedHome = ()=>{
const location = useLocation()
const [popup,setpopup] = useState(false)
const [images, setImages] = React.useState([]);
const maxNumber = 69;
const onChange = (imageList, addUpdateIndex) => {
  // data for submit
  console.log(imageList, addUpdateIndex);
  setImages(imageList);
};
console.log('images :>> ', images);
useEffect(()=>{
  location.state ? setpopup(true): setpopup(false)
  return
},[location])


  return(
  <>
  {
    popup &&
    <div className="alert alert-warning alert-dismissible fade show" role="alert">
      <strong>{location.state.message}</strong>
      <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close" onClick={()=> setpopup((prev)=> !prev)}/>
    </div>
  }
  {/* {location.state.message} */}
  </>
 ) 
}
export {FeedHome}