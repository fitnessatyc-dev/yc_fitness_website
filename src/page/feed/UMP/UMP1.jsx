import { Link, useNavigate } from "react-router-dom"
import { PageHeader, TextCom, ButtonCom, CheckMediaWidth } from "../../../component"
import { StyledUMP1 } from "../../../theme"
import { useState } from "react"
import Swal from "sweetalert2"
import { useDispatch, useSelector } from "react-redux"
import { PostMemberPlan } from "../../../store"
import { useTheme } from "styled-components"

const UMP1 = () => {
  const {userLogin_data} = useSelector((state)=>state.auth)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data,setData]= useState({
    height_ft : null,
    height_in:null,
    age:null,
    gender:"male",
    neck:null,
    waist:null,
    shoulders:null,
    thigh:null,
    calf:null,
    arms:null,
    chest:null,
    wrist:null,
    hip:null
  })
  const theme = useTheme()

  const ControlValue = (name,value)=>{
    
    setData({...data,[name]: value.length>0?value:null})
  }
  console.log('data', data)
  const ChangeRoute = ()=>{
    const NotHaveNull = Object.values(data).every(x=> x!==null)
  if(NotHaveNull){
    dispatch(PostMemberPlan(data))
    navigate('/app/ump-2')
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
      title: "Please Fill All Fields!"
    });
  }
  }
  return (
    <StyledUMP1 className="container-fluid">
      <PageHeader />
      <div className="form">
        <div className={`${CheckMediaWidth() ? 'mb-3' : 'mb-3'}`}>
        <TextCom align={'center'} color={theme.textColor} className={`mb-4 mt-4 fw-bold`}  size={20} smallsize={16}>Body Measurement</TextCom>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Height :</TextCom>

                <div className="input-style" style={{ width: '52%' }}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                    onChange={(e)=>ControlValue('height_ft',e.target.value)}
                  />
                  <TextCom color={theme.textColor}>ft</TextCom>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                    onChange={(e)=>ControlValue('height_in',e.target.value)}

                  />
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={`${20}`}>Age :</TextCom>
                <div className="input-style" style={{ width: '52%' }}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                    onChange={(e)=>ControlValue('age',e.target.value)}

                  />
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2 custom-select">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Gender :</TextCom>
                <select name="gender" id="gender" onChange={(e)=>ControlValue('gender',e.target.value)}>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Neck :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('neck',e.target.value)}
                    />
                  </div>
                  <TextCom color={theme.textColor}  size={20} smallsize={16}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Waist :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('waist',e.target.value)}
                      
                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Shoulders :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('shoulders',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
            </div>
            <div className="col-md-1"></div>
            <div className="col-md-5">
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Thigh :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('thigh',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Calf :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('calf',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Arms :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('arms',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Chest :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('chest',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor}  size={20} smallsize={16}>Butt :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('hip',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={theme.textColor} size={20} smallsize={16}>Wrist :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                      onChange={(e)=>ControlValue('wrist',e.target.value)}

                    />
                  </div>
                  <TextCom color={theme.textColor}>in</TextCom>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center my-4">
        <div onClick={()=>ChangeRoute()}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </div>
      </div>
    </StyledUMP1>
  )
}
export { UMP1 }