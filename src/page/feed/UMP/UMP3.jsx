import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom, PageHeader, ButtonCom, UMPTab, MakeActive } from "../../../component"
import Ectomorph from '../../../../assets/ectomorph.svg'
import Endomorph from '../../../../assets/endomorph.svg'
import Mesomorph from '../../../../assets/mesomorph.svg'
import Loseweight from '../../../../assets/loseweight.svg'
import Weightgain from '../../../../assets/weightgain.svg'
import Bodybeauty from '../../../../assets/bodybeauty.svg'
import { useDispatch } from "react-redux"
import { useState } from "react"
import { PostMemberPlan } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"


const UMP3 = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [data, setData] = useState({
    body_type: null,
    main_goal_body_type: null,
  })
  const theme = useTheme()

  const ControlValue = (name, value) => {
    
    setData({ ...data, [name]: value.length > 0 ? value : null })
  }

  const goBack = () => {
    navigate(-1)
  }
  const ChangeRoute = () => {
    const isMainGoalValid = Object.values({ main_goal_body_type: data.main_goal_body_type })
  .every(x => x !== null && x !== '');
    if (isMainGoalValid) {
      dispatch(PostMemberPlan(data))
      navigate('/app/ump-4')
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
        title: "Please choose main gold body type!"
      });
    }
  }
  return (
    <StyledUMP2>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <div className="physical ump3">
              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Body Types</TextCom>
              <div className="container">
                <div className="row">
                  <div className="d-flex flex-column justify-content-center align-items-center">
                    <div className="d-flex justify-content-center align-items-center gap-4">
                      <UMPTab img={Ectomorph} imgwidth='80' imgheight='80' text='Ectomorph' note='' flexcol className={'physicaltab fit-content'} onClick={() => [MakeActive('.physicaltab', 0),ControlValue('body_type','ectomorph')]} fontSize={16} />
                      <UMPTab img={Mesomorph} imgwidth='80' imgheight='80' text='Mesomorph' note='' flexcol className={'physicaltab fit-content'} onClick={() => [MakeActive('.physicaltab', 1),ControlValue('body_type','mesomorph')]} fontSize={16} />
                    </div>
                    <UMPTab img={Endomorph} imgwidth='80' imgheight='80' text='Endomorph' note='' flexcol className={'physicaltab fit-content'} onClick={() => [MakeActive('.physicaltab', 2),ControlValue('body_type','endomorph')]} fontSize={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="preferred ump3">
              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Main Goal</TextCom>
              <UMPTab img={Loseweight} imgwidth='31' imgheight='31' text='Lose Weight' note='Drop extra pounds with ease' className={'maingoal'} onClick={() => [MakeActive('.maingoal', 0),ControlValue('main_goal_body_type','weight_gain')]} />
              <UMPTab img={Weightgain} imgwidth='31' imgheight='31' text='Weight Gain' note='Get Lean and Strong' className={'maingoal'} onClick={() => [MakeActive('.maingoal', 1),ControlValue('main_goal_body_type','weight_loss')]} />
              <UMPTab img={Bodybeauty} imgwidth='31' imgheight='31' text='Body Beauty' note='Stay in Shape' className={'maingoal'} onClick={() => [MakeActive('.maingoal', 2),ControlValue('main_goal_body_type','beauty')]} />
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
        <ButtonCom className='px-5 py-2' onClick={() => goBack()}>Previous</ButtonCom>
        <div onClick={() => ChangeRoute()}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </div>
      </div>
    </StyledUMP2>
  )
}
export { UMP3 }