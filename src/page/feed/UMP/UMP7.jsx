import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom, PageHeader, ButtonCom, UMPTab, UmpNofillTab, MakeActive, MakeUmpNoFillActive } from "../../../component"
import Minimum from '../../../../assets/minimum.svg'
import Average from '../../../../assets/average.svg'
import Good from '../../../../assets/good.svg'
import SleepHero from '../../../../assets/sleephero.svg'
import FullBattery from '../../../../assets/fullbattery.svg'
import HalfBattery from '../../../../assets/halfbattery.svg'
import NoBattery from '../../../../assets/nobattery.svg'
import UMP71 from '../../../../assets/ump7-1.svg'
import { useDispatch } from "react-redux"
import { useEffect, useState } from "react"
import { BadHabitTypeList, PostMemberPlan } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"

const UMP7 = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data, setData] = useState({
    physical_activity: null,
    bad_habit: null,
  })
  const [badHabitTypeList, setBadHabitTypeList] = useState([])
  const theme = useTheme()

  useEffect(() => {
    const CallApi = async () => {
      const result = await Promise.all([
        dispatch(BadHabitTypeList())
      ])
      setBadHabitTypeList(result[0].payload)
      return
    }
    CallApi()
  }, [])

  const ControlValue = (name, value) => {
    setData({ ...data, [name]: value.length > 0 ? value : null })
  }
  const ControlMultipleValue = (value) => {
    let bad_habit = data.bad_habit === null ? [] : data.bad_habit
    if (bad_habit.includes(value)) {
      const index = bad_habit.indexOf(value)
      bad_habit.splice(index, 1)
    } else {
      bad_habit.push(value)
    }
    bad_habit.length === 0 && [bad_habit = null]
    setData({ ...data, bad_habit })
  }

  const goBack = () => {
    navigate(-1)
  }
console.log('data', data)
  const ChangeRoute = () => {
    const NotHaveNull = Object.values(data).every(x => x !== null)
    // if (NotHaveNull) {
      dispatch(PostMemberPlan(data))
      navigate('/app/ump-8')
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

  return (
    <StyledUMP2>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <div className="physical ump7">

              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>How physically active are you?</TextCom>
              <div className="d-flex justify-content-center align-items-center">
                <UMPTab img={UMP71} imgwidth='75' imgheight='75' text='' note='' className={'px-4'} tabClass={'px-3'} flexcol/>
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-md-6">
                    <UmpNofillTab text={'Not Much'} className={'idealweight'} onClick={()=>[MakeUmpNoFillActive('.idealweight',0),ControlValue("physical_activity","not_much")]}/>
                  </div>
                  <div className="col-md-6">
                    <UmpNofillTab text={'1 -2 times a week'} className={'idealweight'} onClick={()=>[MakeUmpNoFillActive('.idealweight',1),ControlValue("physical_activity","1_2_time_a_week")]}/>
                  </div>
                  <div className="col-md-6">
                    <UmpNofillTab text={'3 -5 times a week'} className={'idealweight'} onClick={()=>[MakeUmpNoFillActive('.idealweight',2),ControlValue("physical_activity","3_5_time_a_week")]}/>
                  </div>
                  <div className="col-md-6">
                    <UmpNofillTab text={'5 -7 times a week'} className={'idealweight'} onClick={()=>[MakeUmpNoFillActive('.idealweight',3),ControlValue("physical_activity","5_7_time_a_week")]}/>
                  </div>
                </div>
              </div>
              {/* <UMPTab img={Average} imgwidth='75' imgheight='75' text='Average' note='5 - 6 hours' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 1)} />
              <UMPTab img={Good} imgwidth='75' imgheight='75' text='Good' note='7 - 8 hours' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 2)} />
              <UMPTab img={SleepHero} imgwidth='75' imgheight='75' text='Sleep hero' note='More than 8 hours' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 3)} /> */}

            </div>
          </div>
          <div className="col-md-6">
            <div className="preferred ump7">
              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Bad habits</TextCom>
              {
                badHabitTypeList.map((item,idx)=>(
                  <UMPTab img={item.image_url} imgwidth='31' imgheight='31' text={item.name} note='' className={'preferredtab'} onClick={() => [MakeActive('.preferredtab', idx,true),ControlMultipleValue(item.id)]} />
                ))
              }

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
export { UMP7 }