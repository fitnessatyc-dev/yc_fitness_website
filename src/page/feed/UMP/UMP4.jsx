import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom,PageHeader,ButtonCom, UMPTab, MakeActive } from "../../../component"
import Attheoffice from '../../../../assets/attheoffice.svg'
import WalkingDaily from '../../../../assets/walkingdaily.svg'
import WorkingPhysically from '../../../../assets/workingphysically.svg'
import Mostlyathome from '../../../../assets/mostlyathome.svg'
import WFH from '../../../../assets/workoutathome.svg'


const UMP4 = ()=>{
  const navigate = useNavigate()
  const goBack =()=>{
    navigate(-1)
  }
return(
  <StyledUMP2>
    <div className="mb-4">
    <PageHeader text={'Choose One of The Following'}/>
    </div>
    <div className="container-fluid">
      <div className="row">
        <div className="col-md-6">
          <div className="physical ump4">
            <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Your Typical Day</TextCom>
          <UMPTab img={Attheoffice} imgwidth='' imgheight='' text='At the office' note='Little to no physical activity' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',0)}/>
          <UMPTab img={WalkingDaily} imgwidth='' imgheight='' text='Walking Daily' note='Moderate amount of physical Activity' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',1)}/>
          <UMPTab img={WorkingPhysically} imgwidth='' imgheight='' text='Working Physically' note='Good amount of physical activity' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',2)}/>
          <UMPTab img={Mostlyathome} imgwidth='' imgheight='' text='Mostly at Home' note='No physical activity at all' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',3)}/>
          
          </div>
        </div>
        <div className="col-md-6">
          <div className="preferred ump4">
            <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Diet Type</TextCom>
            <UMPTab img={WFH} imgwidth='' imgheight='' text='Traditional' note='with minimal equipments' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',0)}/>

          </div>
        </div>
      </div>
    </div>
    <div className="d-flex justify-content-center align-items-center gap-4 mt-3">
     <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
    <Link to={'/app/ump-5'}>
    <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
    </Link>
    </div>
  </StyledUMP2>
)
}
export {UMP4}