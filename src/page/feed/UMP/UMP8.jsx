import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom, PageHeader, ButtonCom, UMPTab, MakeActive } from "../../../component"
import UMP81 from '../../../../assets/ump8-1.svg'
import UMP82 from '../../../../assets/ump8-2.svg'
import UMP83 from '../../../../assets/ump8-3.svg'
import UMP84 from '../../../../assets/ump8-4.svg'
import UMP85 from '../../../../assets/ump8-5.svg'
import UMP86 from '../../../../assets/ump8-6.svg'
import UMP87 from '../../../../assets/ump8-7.svg'
import PureModal from 'react-pure-modal';
import { useDispatch, useSelector } from "react-redux"
import { PostMemberPlan, memeberPlanClientUpdate } from "../../../store"
import Swal from "sweetalert2"
import { useTheme } from "styled-components"

const UMP8 = () => {
  const [showOverview, setShowOverview] = useState(false);
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { PostMemberPlan_data } = useSelector((state) => state.memberPlan)
  const { userLogin_data } = useSelector((state) => state.auth)
  const [apiCalling, setapiCalling] = useState(false)
  const [data, setData] = useState({
    daily_water_intake: null,
    weight: null,
    ideal_weight: null,
    proficient_level: null,
  })
  const theme = useTheme()

  const ControlValue = (name, value) => {
    setData({ ...data, [name]: value.length > 0 ? value : null })
  }

  const goBack = () => {
    navigate(-1)
  }
  const ChangeRoute = async () => {
    const isAllValid = Object.values({
      weight: data.weight,
      ideal_weight: data.ideal_weight,
      proficient_level: data.proficient_level
    }).every(x => x !== null && x !== '');
    if (isAllValid) {
      setShowOverview(true);
      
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
        title: "Please choose your current and ideal weights and also your proficiency level!"
      });
    }
  }
  const ConfirmAndSubmit = async () => {
  setShowOverview(false);
  setapiCalling(true);

  let obj = {
    user: userLogin_data.data.user.id,
    physical_limitation: PostMemberPlan_data.physical_limitation,
    preferred_activities: PostMemberPlan_data.preferred_activities,
    body_type: PostMemberPlan_data.body_type,
    main_goal_body_type: PostMemberPlan_data.main_goal_body_type,
    daily_life: PostMemberPlan_data.daily_life,
    diet_type: Number(PostMemberPlan_data.diet_type),
    average_night: PostMemberPlan_data.average_night,
    energy_level: PostMemberPlan_data.energy_level,
    last_ideal_weight: PostMemberPlan_data.last_ideal_weight,
    attention_area: PostMemberPlan_data.attention_area,
    physical_activity: PostMemberPlan_data.physical_activity,
    bad_habit: PostMemberPlan_data.bad_habit,

    daily_water_intake: data.daily_water_intake,
    weight: Number(data.weight),
    ideal_weight: Number(data.ideal_weight),
    proficient_level: data.proficient_level,

    height_ft: Number(PostMemberPlan_data.height_ft),
    height_in: Number(PostMemberPlan_data.height_in),
    age: Number(PostMemberPlan_data.age),
    gender: PostMemberPlan_data.gender,
    neck: Number(PostMemberPlan_data.neck),
    waist: Number(PostMemberPlan_data.waist),
    shoulders: Number(PostMemberPlan_data.shoulders),
    thigh: Number(PostMemberPlan_data.thigh),
    calf: Number(PostMemberPlan_data.calf),
    arms: Number(PostMemberPlan_data.arms),
    chest: Number(PostMemberPlan_data.chest),
    wrist: Number(PostMemberPlan_data.wrist),
    hip: Number(PostMemberPlan_data.hip)
  };

  const result = await Promise.all([
    dispatch(memeberPlanClientUpdate(obj))
  ]);
  console.log("member plan", result)
  if (result[0].payload.isFullFilled) {
    navigate('/app/ump-9');
  } else {
    Swal.fire({
      title: "Request Fail",
      text: "Please kindly contact our administrator",
      icon: "error"
    });
    setapiCalling(false);
  }
};
  return (
    <StyledUMP2 className={`${apiCalling && 'opacity-7 pointer-none'}`}>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <div className="physical ump8">
              <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Daily water intake</TextCom>
              <UMPTab img={UMP81} imgwidth='31' imgheight='31' text='I only have coffee or tea' note='' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 0), ControlValue("daily_water_intake", "1")]} />
              <UMPTab img={UMP82} imgwidth='31' imgheight='31' text='About 2 glasses' note='' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 1), ControlValue("daily_water_intake", "2")]} />
              <UMPTab img={UMP83} imgwidth='31' imgheight='31' text='2 - 6 glasses' note='' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 2), ControlValue("daily_water_intake", "2to6")]} />
              <UMPTab img={UMP84} imgwidth='31' imgheight='31' text='More than 6 glasses' note='' className={'physicaltab'} onClick={() => [MakeActive('.physicaltab', 3), ControlValue("daily_water_intake", "more_6")]} />

            </div>
          </div>
          <div className="col-md-6">
            <div className="container-fluid h-100">
              <div className="col-md-12">
                <div className="preferred ump8-1">
                  <TextCom color={theme.textColor} align={'center'}>Weight</TextCom>
                  <div className="flex-input">
                    <TextCom color={theme.textColor}>Current Weight :</TextCom>
                    <div className="input-style">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("weight", e.target.value)}

                      />
                    </div>
                  </div>
                  <div className="flex-input">
                    <TextCom color={theme.textColor}>Ideal Weight :</TextCom>
                    <div className="input-style">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                        onChange={(e) => ControlValue("ideal_weight", e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="preferred ump8-2 h-100">
                  <TextCom color={theme.textColor} align={'center'} className={'mb-4 fw-bold'}>Your proficient Level</TextCom>
                  <UMPTab img={UMP85} imgwidth='26' imgheight='26' text='Beginner' note='' className={'preferredtab'} onClick={() => [MakeActive('.preferredtab', 0), ControlValue("proficient_level", "beginner")]} />
                  <UMPTab img={UMP86} imgwidth='26' imgheight='26' text='Advanced' note='' className={'preferredtab'} onClick={() => [MakeActive('.preferredtab', 1), ControlValue("proficient_level", "advanced")]} />
                  <UMPTab img={UMP87} imgwidth='26' imgheight='26' text='Professional' note='' className={'preferredtab'} onClick={() => [MakeActive('.preferredtab', 2), ControlValue("proficient_level", "professional")]} />
                </div>

              </div>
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
      <PureModal
      replace={true}
      isOpen={showOverview}
      scrollable={true}
      onClose={() => setShowOverview(false)}
    >
      <div className="modalForm overview-modal">
        <TextCom as='h2' size='32px' className='mb-3'>Review Your Data</TextCom>

        <div className="overview-list">
          {Object.entries(PostMemberPlan_data).map(([key, value]) => (
            <div key={key} className="d-flex justify-content-between mb-2">
              <TextCom className='fw-bold'>{key.replaceAll('_',' ')}:</TextCom>
              <TextCom>{value?.toString()}</TextCom>
            </div>
          ))}

          {/* also include selected UMP8 inputs */}
          <div className="d-flex justify-content-between mb-2">
            <TextCom className='fw-bold'>Daily Water Intake:</TextCom>
            <TextCom>{data.daily_water_intake}</TextCom>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <TextCom className='fw-bold'>Weight:</TextCom>
            <TextCom>{data.weight}</TextCom>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <TextCom className='fw-bold'>Ideal Weight:</TextCom>
            <TextCom>{data.ideal_weight}</TextCom>
          </div>
          <div className="d-flex justify-content-between mb-2">
            <TextCom className='fw-bold'>Proficient Level:</TextCom>
            <TextCom>{data.proficient_level}</TextCom>
          </div>
        </div>

        <div className="mt-4 d-flex justify-content-end gap-3">
          <ButtonCom onClick={() => setShowOverview(false)}>Cancel</ButtonCom>
          <ButtonCom onClick={() => ConfirmAndSubmit()}>Confirm & Submit</ButtonCom>
        </div>
      </div>
    </PureModal>
    </StyledUMP2>
  )
}
export { UMP8 }