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


const UMP5 = ()=>{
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
          <div className="physical ump5">
            <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Sleeping Hours</TextCom>
          <UMPTab img={Minimum} imgwidth='31' imgheight='31' text='Minimal' note='Less than 5 hours' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',0)}/>
          <UMPTab img={Average} imgwidth='31' imgheight='31' text='Average' note='5 - 6 hours' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',1)}/>
          <UMPTab img={Good} imgwidth='31' imgheight='31' text='Good' note='7 - 8 hours' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',2)}/>
          <UMPTab img={SleepHero} imgwidth='31' imgheight='31' text='Sleep hero' note='More than 8 hours' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',3)}/>
          
          </div>
        </div>
        <div className="col-md-6">
          <div className="preferred ump5">
            <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Energy Level</TextCom>
            <UMPTab img={FullBattery} imgwidth='31' imgheight='31' text='Even Throughout the day' note='with minimal equipments' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',0)}/>
            <UMPTab img={HalfBattery} imgwidth='31' imgheight='31' text={`I feel a dip in energy`} note={' around lunch time note'} className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',1)}/>
            <UMPTab img={NoBattery} imgwidth='31' imgheight='31' text='I need a nap after meals' note='walking with guidance' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',2)}/>
          
          </div>
        </div>
      </div>
    </div>
    <div className="d-flex justify-content-center align-items-center gap-4 mt-3">
     <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
    <Link to={'/app/ump-6'}>
    <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
    </Link>
    </div>
  </StyledUMP2>
)
}
export {UMP5}