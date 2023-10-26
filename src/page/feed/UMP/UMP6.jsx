import { Link } from "react-router-dom"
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

const UMP6 = () => {
  return (
    <StyledUMP2>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <div className="physical">

              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4'}>When was the last time you were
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
            <div className="preferred">
              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4'}>Energy Level</TextCom>
              <UMPTab img={FullBattery} imgwidth='75' imgheight='75' text='Even Throughout the day' note='with minimal equipments' className={'preferredtab'} onClick={() => MakeActive('.preferredtab', 0)} />
              <UMPTab img={HalfBattery} imgwidth='75' imgheight='75' text='I feel a dip in energy around lunch time' note='' className={'preferredtab'} onClick={() => MakeActive('.preferredtab', 1)} />
              <UMPTab img={NoBattery} imgwidth='75' imgheight='75' text='I need a nap after meals' note='walking with guidance' className={'preferredtab'} onClick={() => MakeActive('.preferredtab', 2)} />

            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-4">
        <ButtonCom className='px-5 py-2'>Previous</ButtonCom>
        <Link to={'/app/ump-7'}>
          <ButtonCom className='px-5 py-2'>Next</ButtonCom>
        </Link>
      </div>
    </StyledUMP2>
  )
}
export { UMP6 }