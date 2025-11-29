import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom,PageHeader,ButtonCom, UMPTab, MakeActive } from "../../../component"
import Disallowed from '../../../../assets/disallow.svg'
import BackPain from '../../../../assets/backpain.svg'
import KneePain from '../../../../assets/kneepain.svg'
import LimitedMobi from '../../../../assets/limitedmobility.svg'
import Other from '../../../../assets/other.svg'
import WFH from '../../../../assets/workoutathome.svg'
import WFG from '../../../../assets/workoutatgym.svg'
import Running from '../../../../assets/running.svg'
import Walking from '../../../../assets/walking.svg'
import { useDispatch } from "react-redux"
import { useState } from "react"
import { PostMemberPlan } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"


const UMP2 = ()=>{
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data,setData]=useState({
    physical_limitation:null,
    preferred_activities:null,
  })
  const theme = useTheme()

  const ControlValue = (name,value)=>{
    
    setData({...data,[name]: value.length>0?value:null})
  }
console.log('data', data)
  const goBack =()=>{
    navigate(-1)
  }
  const ChangeRoute = ()=>{
    const NotHaveNull = Object.values(data).every(x=> x!==null)
  // if(NotHaveNull){
    dispatch(PostMemberPlan(data))
    navigate('/app/ump-3')
  // }else{
  //   const Toast = Swal.mixin({
  //     toast: true,
  //     position: "top-end",
  //     showConfirmButton: false,
  //     timer: 3000,
  //     timerProgressBar: true,
  //     didOpen: (toast) => {
  //       toast.onmouseenter = Swal.stopTimer;
  //       toast.onmouseleave = Swal.resumeTimer;
  //     }
  //   });
  //   Toast.fire({
  //     icon: "error",
  //     title: "Please check one of Each side!"
  //   });
  // }
  }
return(
  <StyledUMP2 className="container-fluid">
    <div className="mb-4">
    <PageHeader text={'Choose One of The Following'}/>
    </div>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-6">
          <div className="physical ump2">
            <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'} size={'24'} smallsize='16'>Physical Limitations</TextCom>
          <UMPTab img={Disallowed} imgwidth='31' imgheight='31' text='None' note='' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',0),ControlValue('physical_limitation','none')]}/>
          <UMPTab img={BackPain} imgwidth='31' imgheight='31' text='Back Pain' note='' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',1),ControlValue('physical_limitation','back_pain')]}/>
          <UMPTab img={KneePain} imgwidth='31' imgheight='31' text='Knee Pain' note='' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',2),ControlValue('physical_limitation','knee_pain')]}/>
          <UMPTab img={LimitedMobi} imgwidth='31' imgheight='31' text='Limited Mobility' note='' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',3),ControlValue('physical_limitation','limited_mobility')]}/>
          <UMPTab img={Other} imgwidth='31' imgheight='31' text='Other' note='' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',4),ControlValue('physical_limitation','other')]}/>
          
          </div>
        </div>
        <div className="col-md-6">
          <div className="preferred ump2">
            <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'} size={'24'} smallsize='16'>Preferred Activities</TextCom>
            <UMPTab img={WFH} imgwidth='27' imgheight='27' text='Working out at Home' note='with minimal equipments' className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',0),ControlValue('preferred_activities','working_out_at_home')]}/>
            <UMPTab img={WFG} imgwidth='27' imgheight='27' text='Working out at Gym' note='with Weights and Machines' className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',1),ControlValue('preferred_activities','working_out_at_gym')]}/>
            <UMPTab img={Running} imgwidth='27' imgheight='27' text='Running' note='Running with guidance' className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',2),ControlValue('preferred_activities','running')]}/>
            <UMPTab img={Walking} imgwidth='30' imgheight='30' text='Walking' note='walking with guidance' className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',3),ControlValue('preferred_activities','walking')]}/>
          
          </div>
        </div>
      </div>
    </div>
    <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
    <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
    <div onClick={()=>ChangeRoute()}>
    <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
    </div>

    </div>
  </StyledUMP2>
)
}
export {UMP2}