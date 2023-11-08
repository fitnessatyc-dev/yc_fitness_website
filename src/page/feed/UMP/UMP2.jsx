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


const UMP2 = ()=>{
  const navigate = useNavigate()
  const goBack =()=>{
    navigate(-1)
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
            <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'} size={'24'} smallsize='16'>Physical Limitations</TextCom>
          <UMPTab img={Disallowed} imgwidth='31' imgheight='31' text='None' note='' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',0)}/>
          <UMPTab img={BackPain} imgwidth='31' imgheight='31' text='Back Pain' note='' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',1)}/>
          <UMPTab img={KneePain} imgwidth='31' imgheight='31' text='Knee Pain' note='' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',2)}/>
          <UMPTab img={LimitedMobi} imgwidth='31' imgheight='31' text='Limited Mobility' note='' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',3)}/>
          <UMPTab img={Other} imgwidth='31' imgheight='31' text='Other' note='' className={'physicaltab'} onClick={()=> MakeActive('.physicaltab',4)}/>
          
          </div>
        </div>
        <div className="col-md-6">
          <div className="preferred ump2">
            <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'} size={'24'} smallsize='16'>Preferred Activities</TextCom>
            <UMPTab img={WFH} imgwidth='27' imgheight='27' text='Working out at Home' note='with minimal equipments' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',0)}/>
            <UMPTab img={WFG} imgwidth='27' imgheight='27' text='Working out at Gym' note='with Weights and Machines' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',1)}/>
            <UMPTab img={Running} imgwidth='27' imgheight='27' text='Running' note='Running with guidance' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',2)}/>
            <UMPTab img={Walking} imgwidth='30' imgheight='30' text='Walking' note='walking with guidance' className={'preferredtab'} onClick={()=> MakeActive('.preferredtab',3)}/>
          
          </div>
        </div>
      </div>
    </div>
    <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
    <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
    <Link to={'/app/ump-3'}>
    <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
    </Link>

    </div>
  </StyledUMP2>
)
}
export {UMP2}