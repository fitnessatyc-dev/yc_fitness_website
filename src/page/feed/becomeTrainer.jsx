import { Fragment, useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom";
import InputFiles from 'react-input-files';
import ImageUploading from 'react-images-uploading';
import { AiOutlineDownload } from 'react-icons/ai'
import { MdCancel } from 'react-icons/md'
import { TfiHeadphoneAlt } from 'react-icons/tfi'

import { StyledBecomeTrainer } from "../../theme/page"
import { TextCom, ButtonCom, PageHeader } from "../../component"
import { useDispatch, useSelector } from "react-redux";
import Swal from "sweetalert2";
import { fetchTrainerProfile, trainerRequestUpdate } from "../../store";
import { useTheme } from "styled-components";

const BecomeATrainer = () => {
  const { data } = useSelector((state) => state.auth.userLogin_data)
  const userData = useSelector((state) => state.auth.user_data); 
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [popup, setpopup] = useState(false)
  const [apiCalling, setapiCalling] = useState(false)
  const [images, setImages] = useState([]);
  const [pdf, setPdf] = useState([])
  const [formData, setFormData] = useState({
    year_of_experience: null,
    join_purpose: null,
    age: null,
    gender: data?.user?.gender,
    height_ft: null,
    height_inch: null,
    weight: null,
    chest: null,
    neck: null,
    hip: null,
    calf: null,
    shoulders: null,
    wrist: null,
    arms: null,
    waist: null,
    thigh: null,
    trainer_photo_line: [],
    certificate: 0
  })
  const [isUpdate, setIsUpdate] = useState(false)
  const maxNumber = 10;
  const theme = useTheme();

  const ControlValue = (name, value) => {
    setFormData({ ...formData, [name]: value.length > 0 ? value : null })
  }

  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList, addUpdateIndex);
    setImages(imageList);
    let trainer_photo_line = []
    imageList.map((item, idx) => {
      console.log(item)
      trainer_photo_line.push({ photo: item.data_url.split(',')[1] })
    })
    ControlValue("trainer_photo_line", trainer_photo_line);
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
      setPdf({ [fileToLoad.name]: base64File })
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
      setFormData({ ...formData, certificate: pdf[key].split(',')[1] })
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
    return obj[obj.length - 1]
  }, [pdf])
  const ChangeRoute = async () => {
    setapiCalling(true)
    // formData.trainer_photo_line = undefined
    const NotHaveNull = Object.values(formData).every(x => x !== null)
    
    console.log(formData)
    if (NotHaveNull) {
      if(formData.trainer_photo_line.length > 0){
        const obj = {
          trainer_name: data?.user?.name,
          phone: data?.user?.login,
          gmail: "dummy@gmail.com",
          year_of_experience: formData.year_of_experience,
          certificate: formData.certificate,
          join_purpose: formData.join_purpose,
          age: formData.age,
          // gender: formData.gender,
          height_ft: formData.height_ft,
          height_inch: formData.height_inch,
          weight: formData.weight,
          chest: formData.chest,
          neck: formData.neck,
          hip: formData.hip,
          calf: formData.calf,
          shoulders: formData.shoulders,
          wrist: formData.wrist,
          arms: formData.arms,
          waist: formData.waist,
          thigh: formData.thigh,
          state: 'approve',
          trainer_photo_line: formData.trainer_photo_line
        }
        const result = await Promise.all([
          dispatch(trainerRequestUpdate(obj))
        ])
        if (result[0].payload.isFullFilled) {
          if(isUpdate){
            const Toast = Swal.mixin({
              toast: true,
              position: "top-end",
              showConfirmButton: false,
              timer: 3000,
              timerProgressBar: true,
              didOpen: (toast) => {
                toast.onmouseenter = Swal.stopTimer;
                toast.onmouseleave = Swal.resumeTimer;
              }
            });
            Toast.fire({
              icon: "success",
              title: "Trainer profile updated successfully"
            });
          }else{
  
            navigate('/app/ump-9', { state: { from: 'becomeTrainer' } })
          }
        } else {
          const Toast = Swal.mixin({
            toast: true,
            position: "top-end",
            showConfirmButton: false,
            timer: 3000,
            timerProgressBar: true,
            didOpen: (toast) => {
              toast.onmouseenter = Swal.stopTimer;
              toast.onmouseleave = Swal.resumeTimer;
            }
          });
          Toast.fire({
            icon: "error",
            title: "Something went wrong!"
          });
        }
      }else{
        const Toast = Swal.mixin({
          toast: true,
          position: "top-end",
          showConfirmButton: false,
          timer: 3000,
          timerProgressBar: true,
          didOpen: (toast) => {
            toast.onmouseenter = Swal.stopTimer;
            toast.onmouseleave = Swal.resumeTimer;
          }
        });
        Toast.fire({
          icon: "error",
          title: "Please upload some photoes of you!!"
        });
      }
      
    } else {
      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        }
      });
      console.log('formData',formData)
      Toast.fire({
        icon: "error",
        title: "Please fill all fields!"
      });
    }
    setapiCalling(false)
  }

  const fetchTrainerDetails = async () => {
    const obj = {
      filters: `[('user_id','=',${userData.id})]`
    }
    const response = await dispatch(fetchTrainerProfile(obj))
    console.log('tainer result', response)
    if(response.payload && response.payload.length > 0){
      const payloadData = response.payload[0]; // Assuming the first element in payload
      setFormData((prevFormData) => {
        const updatedFormData = { ...prevFormData, ...payloadData };
      
        // Handle the 'gender' key specifically
        if (payloadData.gender === null) {
          updatedFormData.gender = userData.gender; // Set a default value or take specific action
        }

        updatedFormData.trainer_photo_line = []
      
        return updatedFormData;
      });
      setIsUpdate(true)
    }
  }

  useEffect(() => {
    fetchTrainerDetails()
  },[])
  return (
    <StyledBecomeTrainer className={`container-fluid ${apiCalling && 'opacity-7 pointer-none'}`}>
      <PageHeader />
      <div className="container-fluid">
        <div className="main-form-group">

          <TextCom align={'center'} color={theme.textColor} className='mt-4 fw-bold' size={18}>Fill the following Info to become a trainer</TextCom>

          <section className="form-fill">
            <div className="container-fluid">
              <div className={`row px-3 py-3`}>
                <div className="col-md-5 border-color">
                  <div className="flex-input mt-4">
                    <TextCom color={theme.textColor}>Name :</TextCom>
                    <TextCom color={theme.textColor}>{data?.user?.name}</TextCom>
                  </div>

                  <div className="flex-input">
                    <TextCom color={theme.textColor}>Phone :</TextCom>
                    <TextCom color={theme.textColor}>{data?.user?.login}</TextCom>
                  </div>

                  <div className="flex-input">
                    <TextCom color={theme.textColor}>Gmail :</TextCom>
                    <TextCom color={theme.textColor}>mgmya@gmail.com</TextCom>
                  </div>
                  <div className="flex-input">
                    <TextCom color={theme.textColor}>Year of experience :</TextCom>
                    <div className="input-style">
                      <input
                        type="number"
                        id="yoe"
                        name="yoe"
                        value={formData.year_of_experience}
                        onChange={(e) => ControlValue("year_of_experience", e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="flex-input">
                    <TextCom color={theme.textColor}>Photos of you :</TextCom>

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
                                  <img src={image['data_url']} alt="" width={50} height={50} className="img-fluid" />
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
                    <TextCom color={theme.textColor}>Certificate (optional) :</TextCom>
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
                    <TextCom color={theme.textColor}>Why Do You Wanna Join Us?</TextCom>
                    <div className="input-style w-100">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        value={formData.join_purpose}
                        onChange={(e) => ControlValue("join_purpose", e.target.value)}

                      />
                    </div>
                  </div>
                </div>
                <div className="col-md-7">

                  <div className="container-fluid">
                    <div className="flex-input">
                      <TextCom color={theme.textColor}>Age :</TextCom>
                      <div className="input-style">
                        <input
                          type="text"
                          id="yoe"
                          name="yoe"
                          value={formData.age}
                          onChange={(e) => ControlValue("age", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex-input">
                      <TextCom color={theme.textColor}>Height :</TextCom>
                      <div className="input-style">
                        <input
                          type="text"
                          id="yoe"
                          name="yoe"
                          value={formData.height_ft}
                          onChange={(e) => ControlValue("height_ft", e.target.value)}

                        />
                        <TextCom color={theme.textColor}>ft</TextCom>
                        <input
                          type="text"
                          id="yoe"
                          name="yoe"
                          value={formData.height_inch}
                          onChange={(e) => ControlValue("height_inch", e.target.value)}

                        />
                        <TextCom color={theme.textColor}>in</TextCom>

                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Weight :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">
                            <div className="input-style w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.weight}
                                onChange={(e) => ControlValue("weight", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>Lb</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Neck :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">
                            <div className="input-style w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.neck}
                                onChange={(e) => ControlValue("neck", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Calf :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.calf}
                                onChange={(e) => ControlValue("calf", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Wrist :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.wrist}
                                onChange={(e) => ControlValue("wrist", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>
                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Waist :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.waist}
                                onChange={(e) => ControlValue("waist", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>
                      </div>
                      <div className="col-md-6">


                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Chest :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.chest}
                                onChange={(e) => ControlValue("chest", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Hip :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.hip}
                                onChange={(e) => ControlValue("hip", e.target.value)}
                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Shoulders :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.shoulders}
                                onChange={(e) => ControlValue("shoulders", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>

                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Arms :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.arms}
                                onChange={(e) => ControlValue("arms", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>

                        </div>
                        <div className="flex-input d-flex justify-content-between">
                          <TextCom color={theme.textColor}>Thigh :</TextCom>
                          <div className="d-flex justify-content-end align-items-end right-side-input">

                            <div className="input-style  w-100">
                              <input
                                type="text"
                                id="yoe"
                                name="yoe"
                                value={formData.thigh}
                                onChange={(e) => ControlValue("thigh", e.target.value)}

                              />
                            </div>
                            <TextCom color={theme.textColor}>in</TextCom>
                          </div>
                        </div>


                      </div>
                    </div>
                  </div>


                  <div className="d-flex justify-content-center align-items-center gap-3">
                    <ButtonCom className='px-4 py-2' onClick={() => ChangeRoute()}>Submit</ButtonCom>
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