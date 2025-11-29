import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom, PageHeader, ButtonCom, UMPTab, MakeActive } from "../../../component"
import Attheoffice from '../../../../assets/attheoffice.svg'
import WalkingDaily from '../../../../assets/walkingdaily.svg'
import WorkingPhysically from '../../../../assets/workingphysically.svg'
import Mostlyathome from '../../../../assets/mostlyathome.svg'
import WFH from '../../../../assets/workoutathome.svg'
import { useDispatch } from "react-redux"
import { useEffect, useMemo, useState } from "react"
import { DietTypeList, PostMemberPlan } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"

const UMP4 = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data, setData] = useState({
    daily_life: null,
    diet_type: null,
  })
  const theme = useTheme()
  const [dietTypeList, setDietTypeList] = useState([])

  useEffect(() => {
    const CallApi = async () => {
      const result = await Promise.all([
        dispatch(DietTypeList())
      ])
      setDietTypeList(result[0].payload)
      return
    }
    CallApi()
  }, [])
  const ControlValue = (name, value) => {
    console.log('name', name)
    console.log('value', value)
    setData({ ...data, [name]: value.toString().length > 0 ? value : null })
  }
  const goBack = () => {
    navigate(-1)
  }
  const ChangeRoute = () => {
    const NotHaveNull = Object.values(data).every(x => x !== null)
    // if (NotHaveNull) {
      dispatch(PostMemberPlan(data))
      navigate('/app/ump-5')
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
            <div className="physical ump4">
              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Your Typical Day</TextCom>
              <UMPTab img={Attheoffice} imgwidth='' imgheight='' text='At the office' note='Little to no physical activity' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 0), ControlValue('daily_life', 'at_the_office')]} />
              <UMPTab img={WalkingDaily} imgwidth='' imgheight='' text='Walking Daily' note='Moderate amount of physical Activity' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 1), ControlValue('daily_life', 'walking_daily')]} />
              <UMPTab img={WorkingPhysically} imgwidth='' imgheight='' text='Working Physically' note='Good amount of physical activity' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 2), ControlValue('daily_life', 'working_physically')]} />
              <UMPTab img={Mostlyathome} imgwidth='' imgheight='' text='Mostly at Home' note='No physical activity at all' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 3), ControlValue('daily_life', 'most_at_home')]} />

            </div>
          </div>
          <div className="col-md-6">
            <div className="preferred ump4">
              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Diet Type</TextCom>
              {
                dietTypeList.map((item, idx) => (
                  <UMPTab img={item.image_url} imgwidth='' imgheight='' text={item.name} note='' className={'dietType'} onClick={() => [MakeActive('.dietType', idx), ControlValue('diet_type', item.id)]} />
                ))
              }
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-4 mt-3">
        <ButtonCom className='px-5 py-2' onClick={() => goBack()}>Previous</ButtonCom>
        <div onClick={() => ChangeRoute()}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </div>
      </div>
    </StyledUMP2>
  )
}
export { UMP4 }