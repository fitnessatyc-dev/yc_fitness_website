import { Fragment, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom";
import InputFiles from 'react-input-files';
import ImageUploading from 'react-images-uploading';
import { AiOutlineDownload } from 'react-icons/ai'
import { MdCancel } from 'react-icons/md'
import { TfiHeadphoneAlt } from 'react-icons/tfi'

import { StyledBecomeTrainer } from "../../theme/page"
import { TextCom, ButtonCom, PageHeader } from "../../component"

const BecomeATrainer = () => {
  const navigate = useNavigate()
  const [popup, setpopup] = useState(false)
  const [images, setImages] = useState([]);
  const [pdf, setPdf] = useState([])
  const maxNumber = 10;

  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList, addUpdateIndex);
    setImages(imageList);
  };

  const ChangeBase64 = (files) => {
    console.log('files :>> ', files);
    // for(let i =0; files.length>i;i++){
    const fileToLoad = files[0];
    const fileReader = new FileReader()
    let base64File;
    fileReader.onload = function (fileLoadedEvent) {
      base64File = fileLoadedEvent.target.result
      console.log('dsf', base64File)
      setPdf({ ...pdf, [fileToLoad.name]: base64File })
    }
    fileReader.readAsDataURL(fileToLoad);
    // }
  }
  const DeleteSpecificPDF = (key) => {
    const pdfs = { ...pdf }
    delete pdfs[key]
    setPdf(pdfs)
  }
  const PDFnamefunction = useMemo(() => {
    let obj = [];
    for (const key in pdf) {
      console.log('key:=>', key)
      obj.push(
        <div className="col-md-12">
          <div className="pdf-tab d-flex justify-content-between align-items-center">

            <a download={`${key}`} href={pdf[key]}>
              <AiOutlineDownload size={20} fill="black" />
            </a>

            {key}
            <div className="image-item__btn-wrapper d-flex cursor-pointer" onClick={() => DeleteSpecificPDF(key)}>
              <ButtonCom icon={<MdCancel />} bgColor='transparent' className='cross-button' />
            </div>
          </div>
        </div>
      )
    }
    return obj
  }, [pdf])

  return (
    <StyledBecomeTrainer className="container-fluid">
      <PageHeader />
      <div className="container-fluid">
        <div className="main-form-group">

          <TextCom align={'center'} color={'#D4AF37'} className='mt-4 fw-bold' size={18}>Fill the following Info to become a trainer</TextCom>

          <section className="form-fill">
            <div className="container-fluid">
              <div className={`row px-3 py-3`}>
                <div className="col-md-5 border-color">
                  <div className="flex-input mt-4">
                    <TextCom color={'#D4AF37'}>Name :</TextCom>
                    <TextCom color={'#D4AF37'}>Mg Mya</TextCom>
                  </div>

                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Phone :</TextCom>
                    <TextCom color={'#D4AF37'}>099732999993</TextCom>
                  </div>

                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Gmail :</TextCom>
                    <TextCom color={'#D4AF37'}>mgmya@gmail.com</TextCom>
                  </div>
                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Year of experience :</TextCom>
                    <div className="input-style">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                      />
                    </div>
                  </div>
                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Photos of you :</TextCom>

                    <ImageUploading
                      multiple
                      value={images}
                      onChange={onChange}
                      maxNumber={maxNumber}
                      dataURLKey="data_url"
                    >
                      {({
                        onImageUpload,
                        isDragging,
                        dragProps,
                      }) => (
                        <div className="upload__image-wrapper">
                          <ButtonCom
                            style={isDragging ? { color: 'red' } : undefined}
                            onClick={onImageUpload}
                            {...dragProps}
                            borderColor='black'
                          >
                            Choose Images
                          </ButtonCom>
                        </div>
                      )}
                    </ImageUploading>
                  </div>
                  <ImageUploading
                    multiple
                    value={images}
                    onChange={onChange}
                    maxNumber={maxNumber}
                    dataURLKey="data_url"
                  >
                    {({
                      imageList,
                      onImageUpdate,
                      onImageRemove,
                    }) => (
                      <div className="container">
                        <div className="row">
                          {
                            imageList.map((image, index) => (
                              <section className='col-md-3 mb-3 img-style'>
                                <div key={index} className="image-item">
                                  <img src={image['data_url']} alt="" className="img-fluid" />
                                  <div className="image-item__btn-wrapper">
                                    <ButtonCom icon={<MdCancel />} bgColor='transparent' className='cross-button' onClick={() => onImageRemove(index)} />
                                    {/* <button onClick={() => onImageUpdate(index)}>Update</button>
                          <button onClick={() => onImageRemove(index)}>Remove</button> */}
                                  </div>
                                </div>
                              </section>
                            ))
                          }

                        </div>
                      </div>
                      // {/* </div> */}
                    )}
                  </ImageUploading>

                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Certificate (optional) :</TextCom>
                    <InputFiles accept='.pdf,.doc' multiple onChange={files => ChangeBase64(files)}>
                      <ButtonCom>Choose File</ButtonCom>
                    </InputFiles>
                  </div>
                  {
                    pdf &&
                    <div className="container-fluid">
                      <div className="row">
                        {PDFnamefunction}
                      </div>
                    </div>
                  }
                  <div className="flex-input flex-column align-items-start">
                    <TextCom color={'#D4AF37'}>Why Do You Wanna Join Us?</TextCom>
                    <div className="input-style w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-7">

                  <div className="container-fluid">
                    <div className="flex-input">
                      <TextCom color={'#D4AF37'}>Age :</TextCom>
                      <div className="input-style">
                        <input
                          type="text"
                          id="yoe"
                          name="yoe"
                        />
                      </div>
                    </div>

                    <div className="flex-input">
                      <TextCom color={'#D4AF37'}>Height :</TextCom>
                      <div className="input-style">
                        <input
                          type="text"
                          id="yoe"
                          name="yoe"
                        />
                        <TextCom color={'#D4AF37'}>ft</TextCom>
                        <input
                          type="text"
                          id="yoe"
                          name="yoe"
                        />
                        <TextCom color={'#D4AF37'}>in</TextCom>

                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Weight :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">
                            <div className="input-style w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>Lb</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Neck :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">
                            <div className="input-style w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Calf :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Wrist :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>
                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Waist :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">


                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Chest :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Hip :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Shoulders :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Arms :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>

                        </div>
                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={'#D4AF37'}>Thigh :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                              />
                            </div>
                            <TextCom color={'#D4AF37'}>in</TextCom>
                          </div>
                        </div>


                      </div>
                    </div>
                  </div>


                  <div className="d-flex justify-content-center align-items-center gap-3">
                    <ButtonCom className='px-4 py-2' onClick={() => navigate('/app/ump-9', { state: { from: 'becomeTrainer' } })}>Submit</ButtonCom>
                    <ButtonCom className='px-4 py-2'>Cancel</ButtonCom>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

    </StyledBecomeTrainer>
  )
}
export { BecomeATrainer }