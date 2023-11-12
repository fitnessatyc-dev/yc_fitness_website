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
import UMP61 from '../../../../assets/ump6-1.svg'
import Bodypart from '../../../../assets/bodypart.svg'

const UMP6 = () => {
  const navigate = useNavigate()
  const goBack =()=>{
    navigate(-1)
  }
  return (
    <StyledUMP2>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <div className="physical ump6">

              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>When was the last time you were
                at your ideal weight?</TextCom>
              <div className="d-flex justify-content-center align-items-center">
                <UMPTab img={UMP61} imgwidth='75' imgheight='75' text='' note='' className={'w-100'} />
              </div>
              <div className="container">
                <div className="row">
                  <div className="col-md-6">
                    <UmpNofillTab text={'Less than a year'} className={'idealweight'} onClick={()=>MakeUmpNoFillActive('.idealweight',0)}/>
                  </div>
                  <div className="col-md-6">
                    <UmpNofillTab text={'1 to 2 years ago'} className={'idealweight'} onClick={()=>MakeUmpNoFillActive('.idealweight',1)}/>
                  </div>
                  <div className="col-md-6">
                    <UmpNofillTab text={'More than 3 years'} className={'idealweight'} onClick={()=>MakeUmpNoFillActive('.idealweight',2)}/>
                  </div>
                  <div className="col-md-6">
                    <UmpNofillTab text={'Never'} className={'idealweight'} onClick={()=>MakeUmpNoFillActive('.idealweight',3)}/>
                  </div>
                </div>
              </div>
              {/* <UMPTab img={Average} imgwidth='75' imgheight='75' text='Average' note='5 - 6 hours' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 1)} />
              <UMPTab img={Good} imgwidth='75' imgheight='75' text='Good' note='7 - 8 hours' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 2)} />
              <UMPTab img={SleepHero} imgwidth='75' imgheight='75' text='Sleep hero' note='More than 8 hours' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 3)} /> */}

            </div>
          </div>
          <div className="col-md-6">
            <div className="preferred ump6 ump6-bodypart position-relative">
              <div className="d-flex flex-column justify-content-center align-items-center">

              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Choose body part you want to play</TextCom>
              <div className="d-flex justify-content-center align-items-center">
              <div className="position-relative body-responsive">
              <div className="something">
              <img src={Bodypart} width={400} height={300} className="opacity-0"/>
              </div>
              <div>
              <img src={Bodypart} className="img-control img-fluid"/>

              </div>
              <div className="back">
              <UMPTab text='Back' tabClass='px-4 py-2' className='body-part' onClick={()=>MakeActive('.body-part',0,true)}/>
              </div>
              <div className="butt">
              <UMPTab text='Butt' tabClass='px-4 py-2' className='body-part' onClick={()=>MakeActive('.body-part',1,true)}/>
              </div>
              <div className="legs">
              <UMPTab text='Legs' tabClass='px-4 py-2' className='body-part' onClick={()=>MakeActive('.body-part',2,true)}/>
              </div>
              <div className="chest">
              <UMPTab text='Chest' tabClass='px-4 py-2' className='body-part' onClick={()=>MakeActive('.body-part',3,true)}/>
              </div>
              <div className="arms">
              <UMPTab text='Arms' tabClass='px-4 py-2' className='body-part' onClick={()=>MakeActive('.body-part',4,true)}/>
              </div>
              <div className="abs">
              <UMPTab text='Abs' tabClass='px-4 py-2' className='body-part' onClick={()=>MakeActive('.body-part',5,true)}/>
              </div>
              </div>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
         <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
        <Link to={'/app/ump-7'}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </Link>
      </div>
    </StyledUMP2>
  )
}
export { UMP6 }