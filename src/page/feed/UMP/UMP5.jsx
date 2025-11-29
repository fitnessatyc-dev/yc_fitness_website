import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom,PageHeader,ButtonCom, UMPTab, MakeActive } from "../../../component"
import Minimum from '../../../../assets/minimum.svg'
import Average from '../../../../assets/average.svg'
import Good from '../../../../assets/good.svg'
import SleepHero from '../../../../assets/sleephero.svg'
import FullBattery from '../../../../assets/fullbattery.svg'
import HalfBattery from '../../../../assets/halfbattery.svg'
import NoBattery from '../../../../assets/nobattery.svg'
import { useDispatch } from "react-redux"
import { useState } from "react"
import { PostMemberPlan } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"

const UMP5 = ()=>{
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data, setData] = useState({
    average_night: null,
    energy_level: null,
  })
  const theme = useTheme()

  const ControlValue = (name, value) => {
    setData({ ...data, [name]: value.length > 0 ? value : null })
  }

  const goBack = () => {
    navigate(-1)
  }
  const ChangeRoute = () => {
    const NotHaveNull = Object.values(data).every(x => x !== null)
    // if (NotHaveNull) {
      dispatch(PostMemberPlan(data))
      navigate('/app/ump-6')
    // } else {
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
  <StyledUMP2>
    <div className="mb-4">
    <PageHeader text={'Choose One of The Following'}/>
    </div>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-6">
          <div className="physical ump5">
            <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Sleeping Hours</TextCom>
          <UMPTab img={Minimum} imgwidth='31' imgheight='31' text='Minimal' note='Less than 5 hours' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',0),ControlValue("average_night","less_than_5_hours")]}/>
          <UMPTab img={Average} imgwidth='31' imgheight='31' text='Average' note='5 - 6 hours' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',1),ControlValue("average_night","5_6_hours")]}/>
          <UMPTab img={Good} imgwidth='31' imgheight='31' text='Good' note='7 - 8 hours' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',2),ControlValue("average_night","7_8_hours")]}/>
          <UMPTab img={SleepHero} imgwidth='31' imgheight='31' text='Sleep hero' note='More than 8 hours' className={'physicaltab'} onClick={()=> [MakeActive('.physicaltab',3),ControlValue("average_night","more_than_8_hours")]}/>
          
          </div>
        </div>
        <div className="col-md-6">
          <div className="preferred ump5">
            <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Energy Level</TextCom>
            <UMPTab img={FullBattery} imgwidth='31' imgheight='31' text='Even Throughout the day' note='with minimal equipments' className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',0),ControlValue("energy_level","even_throughout_the_day")]}/>
            <UMPTab img={HalfBattery} imgwidth='31' imgheight='31' text={`I feel a dip in energy`} note={' around lunch time note'} className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',1),ControlValue("energy_level","a_dip_in_energy_around_lunch_time")]}/>
            <UMPTab img={NoBattery} imgwidth='31' imgheight='31' text='I need a nap after meals' note='walking with guidance' className={'preferredtab'} onClick={()=> [MakeActive('.preferredtab',2),ControlValue("energy_level","a_nap_after_meals")]}/>
          
          </div>
        </div>
      </div>
    </div>
    <div className="d-flex justify-content-center align-items-center gap-4 mt-3">
     <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
     <div onClick={() => ChangeRoute()}>
    <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
    </div>
    </div>
  </StyledUMP2>
)
}
export {UMP5}