import { useState, useMemo, useEffect } from "react";
import Form from 'react-bootstrap/Form';
import InputFiles from 'react-input-files';
import { Carousel } from 'react-responsive-carousel';
import PureModal from 'react-pure-modal';
import { StyledCreatePost } from "../theme"
import { TextCom } from "./TextCom";
import { FaPlayCircle } from "react-icons/fa";
import { MdCancel } from 'react-icons/md'
import { ButtonCom } from "./ButtonCom";
import { AiOutlineDownload } from 'react-icons/ai'
import { RxCross2 } from "react-icons/rx";
import { CheckMediaWidth } from './CheckMediaWidth';
import ProfileImg from '../../assets/profileimg.svg'
import { GiCutDiamond } from 'react-icons/gi'
import { useDispatch, useSelector } from "react-redux";
import { sendCreatePost, sendUpdatePost } from "../store/social/socialSlice";
import { useTheme } from "styled-components";

const EditPostModal = ({ modal, from, data, setModal, setSendCreated, apiCalling, setOffset, setPostList, setCategory, sharedPost }) => {
  const dispatch = useDispatch()
  const userData = useSelector((state) => state.auth.user_data);
  const [uploadFile, setuploadFile] = useState([])
  const [newPostData, setNewPostData] = useState({
    caption: data.caption,
    post_category: data.post_category,
    view_type: data.view_type,
    media_line: []
  })
  const theme = useTheme();
  
  useEffect(() => {
    setNewPostData({
      caption: data.caption,
      post_category: data.post_category,
      view_type: data.view_type,
      media_line: []
    })
  }, [modal])
  const UploadFunc = async (toload, cb) => {
    await new Promise((resolve, reject) => {
      let fileReader = new FileReader()
      fileReader.readAsDataURL(toload);
      fileReader.onload = async function (fileLoadedEvent) {
        let base64File = fileLoadedEvent.target.result
        await cb({ [toload.name]: base64File })
      }
    })
  }

  const ChangeBase64 = async (files) => {
    let reqImg = newPostData.media_line;

    for (let i = 0; files.length > i; i++) {
      const fileToLoad = files[i];
      await UploadFunc(fileToLoad, async (res) => {
        const splitFile = res[fileToLoad.name].split(',')
        if (splitFile[0] === 'data:video/mp4;base64') {
          const obj = {
            image: '',
            video: splitFile[1]
          }
          setNewPostData({ ...newPostData, media_line: [...reqImg, obj] })
        } else {
          const obj = {
            image: splitFile[1],
            video: ''
          }
          setNewPostData({ ...newPostData, media_line: [...reqImg, obj] })
        }
        setuploadFile({ ...uploadFile, ...res })

      })

    }
  }
  const PDFnamefunction = useMemo(() => {
    let obj = [];
    
    for (const key in uploadFile) {
      obj.push(
        <div className="col-md-4 p-0">
          {/* <div className="d-flex justify-content-start align-items-center gap-2"> */}

          <div className="upload-tab">

            {/* <a download={`${key}`} href={uploadFile[key]}>
              <AiOutlineDownload size={20} fill="black" />
            </a> */}
            {
              key.includes('.mp4') || key.includes('.webm') || key.includes('.ogv') ||  key.includes('.mov') || key.includes('.avi') || key.includes('.mkv') ?
                <>
                  <div className="video-tag">
                    <FaPlayCircle fill={theme.textColor} className="play-icon" />
                    <video src={uploadFile[key]} width={90} height={90} />
                  </div>
                </>
                :
                <>
                  <img src={uploadFile[key]} alt={`${key}-YCFitness`} width={100} height={100} />
                </>
            }
            <div className="delete-icon cursor-pointer" onClick={() => DeleteSpecificPDF(key)}>
              <ButtonCom icon={<MdCancel />} bgColor='transparent' className='cross-button' />
            </div>
            {/* </div> */}
          </div>
        </div>
      )
    }
    return obj
  }, [uploadFile])
  const DeleteSpecificPDF = (key) => {
    const uploadFiles = { ...uploadFile }
    delete uploadFiles[key]
    setuploadFile(uploadFiles)
  }
  const sendEdit = async () => {
    const obj = {
      ...newPostData,
      id: data.id
    }
    const res = await dispatch(sendUpdatePost(obj));
    
    setModal(false)
    setuploadFile([])
    setSendCreated((prev) => !prev);
    setOffset(0)
    setPostList([])
    apiCalling()
    // setCategory('home')
  }
  useEffect(() => {
      if(newPostData.post_category === "music") {
        setNewPostData({ ...newPostData, media_line: [] })
        setuploadFile([])
      }
    },[newPostData.post_category])
  return (
    <StyledCreatePost>
      <PureModal
        replace={true}
        isOpen={modal}
        scrollable={true}
        onClose={() => {
          setModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-center align-items-center cross-sign" onClick={() => { setModal(false); return true }}>
            <RxCross2 size={25} />
          </div>
          <br />
          <div className='d-flex justify-content-start align-items-center gap-2'>
            <img src={userData.image_1920} alt="" width={50} height={50} />
            <div className="d-flex justify-content-start align-items-start flex-column gap-1">
              <div className="d-flex justify-content-start align-items-center gap-1">
                <TextCom color={theme.textColor} size={20}>{userData.name}</TextCom>
                {/* <GiCutDiamond fill="#b9f2ff " /> */}
              </div>
              <div className="cursor-pointer flex-input d-flex justify-content-between margin-for-fill pb-2 custom-select">
                <select name="privacy" id="privacy"
                  onChange={(e) => setNewPostData({ ...newPostData, view_type: e.target.value })}
                  value={newPostData.view_type}
                >
                  <option value="public" style={{color : "black"}}>
                    &#x1F310;
                    Public
                  </option>
                  <option value="friend" style={{color : "black"}}>&#129485;Friend Only</option>
                  <option value="only_me" style={{color : "black"}}>	&#128274;Only Me</option>
                </select>
              </div>
            </div>
          </div>
          <div className="category mt-3 mb-2">
            <TextCom color={theme.textColor}>Choose Category</TextCom>
            <Form.Select aria-label="Default select example"
              value={newPostData.post_category}
              onChange={(e) => setNewPostData({ ...newPostData, post_category: e.target.value })}
            >
              <option value="home" style={{color : "black",}}>Home</option>
              <option value="music" style={{color : "black",}}>Media</option>
              <option value="travel" style={{color : "black",}}>Travel</option>
              <option value="food" style={{color : "black",}}>Food</option>
              <option value="religion" style={{color : "black",}}>Religions</option>
              <option value="tech" style={{color : "black",}}>Tech</option>
              <option value="art" style={{color : "black",}}>Art</option>
              <option value="news" style={{color : "black",}}>News</option>

            </Form.Select>
          </div>
          <div className="mt-5">
            <textarea placeholder="What's on your mind?" className="text-area" value={newPostData.caption} onChange={(e) => setNewPostData({ ...newPostData, caption: e.target.value })}></textarea>
          </div>
          {
            !sharedPost &&
            <InputFiles accept={newPostData.post_category === "music" ? '.mp4,.webm,.ogv,.mov,.avi,.mkv' : '.jpg,.mp4,.webm,.ogv,.mov,.avi,.mkv,.jpeg,.png'} onChange={files => ChangeBase64(files)}>
              <ButtonCom>Choose File</ButtonCom>
            </InputFiles>
          }
          {
            uploadFile &&
            <div className="container-fluid mt-3">
              <div className="row">
                {PDFnamefunction}
              </div>
            </div>
          }
          <div className="mt-3 CheckBgColor d-flex justify-content-center align-items-center" onClick={() => sendEdit()}>
            <TextCom size={20}>Edit Post</TextCom>
          </div>
        </div>

      </PureModal>
    </StyledCreatePost>
  )
}
export { EditPostModal }