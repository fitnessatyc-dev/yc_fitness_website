import { useState, useMemo } from "react";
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

const CreatePost = ({ modal, from, data, setModal }) => {
  const [uploadFile, setuploadFile] = useState([])

  const UploadFunc = async (toload, cb) => {
    await new Promise((resolve, reject) => {
      let fileReader = new FileReader()
      fileReader.readAsDataURL(toload);
      fileReader.onload = async function (fileLoadedEvent) {
        let base64File = fileLoadedEvent.target.result
        await cb({ [toload.name]: base64File })
        // setuploadFile({ ...uploadFile, [toload.name]: base64File })
        console.log('object');
      }
    })
  }

  const ChangeBase64 = async (files) => {
    console.log('files :>> ', files);
    for (let i = 0; files.length > i; i++) {
      const fileToLoad = files[i];
      await UploadFunc(fileToLoad, async (res) => {
        console.log(res, 'res', i)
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
              key.includes('.mp4') ?
                <>
                  <div className="video-tag">
                    <FaPlayCircle fill="#D4AF37" className="play-icon" />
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
            <img src={ProfileImg} alt="" width={50} height={50} />
            <div className="d-flex justify-content-start align-items-start flex-column gap-1">
              <div className="d-flex justify-content-start align-items-center gap-1">
                <TextCom color={'#D4AF37'} size={20}>Mg Mya</TextCom>
                <GiCutDiamond fill="#b9f2ff " />
              </div>
              <div className="cursor-pointer flex-input d-flex justify-content-between margin-for-fill pb-2 custom-select">
                <select name="privacy" id="privacy">
                  <option value="public">
                    &#x1F310;
                    Public
                  </option>
                  <option value="friendOnly">&#129485;Friend Only</option>
                  <option value="onlyMe">	&#128274;Only Me</option>
                </select>
              </div>
            </div>
          </div>
          <div className="category mt-3 mb-2">
            <TextCom color='#D4AF37'>Choose Category</TextCom>
            <Form.Select aria-label="Default select example">
              <option>Home</option>
              <option value="1">Media</option>
              <option value="2">Traval</option>
              <option value="3">Food</option>
              <option value="3">Religions</option>
              <option value="3">Tech</option>
              <option value="3">Art</option>
              <option value="3">News</option>

            </Form.Select>
          </div>
          <div className="mt-5">
            <textarea placeholder="What's on your mind?" className="text-area"></textarea>
          </div>
          <InputFiles accept='.jpg,.mp4,.jpeg,.png' multiple onChange={files => ChangeBase64(files)}>
            <ButtonCom>Choose File</ButtonCom>
          </InputFiles>
          {
            uploadFile &&
            <div className="container-fluid mt-3">
              <div className="row">
                {/* <div className="col-md-12">
                  <div className="d-flex justify-content-start align-items-center gap-2"> */}

                {PDFnamefunction}
                {/* </div>
                </div> */}
              </div>
            </div>
          }
          <div className="mt-3 CheckBgColor d-flex justify-content-center align-items-center">
            <TextCom size={20}> Create Post</TextCom>
          </div>
        </div>

      </PureModal>
    </StyledCreatePost>
  )
}
export { CreatePost }