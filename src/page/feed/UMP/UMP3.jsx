import { Link, useNavigate } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom, PageHeader, ButtonCom, UMPTab, MakeActive } from "../../../component"
import Ectomorph from '../../../../assets/ectomorph.svg'
import Endomorph from '../../../../assets/endomorph.svg'
import Mesomorph from '../../../../assets/mesomorph.svg'
import Loseweight from '../../../../assets/loseweight.svg'
import Weightgain from '../../../../assets/weightgain.svg'
import Bodybeauty from '../../../../assets/bodybeauty.svg'


const UMP3 = () => {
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
            <div className="physical ump3">
              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Body Types</TextCom>
              <div className="container">
                <div className="row">
                  <div className="col-md-2"></div>
                  <div className="col-md-4" style={{marginBottom:'5px'}}>
                    <UMPTab img={Ectomorph} imgwidth='80' imgheight='80' text='Ectomorph' note='' flexcol className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 0)}  fontSize={16}/>
                  </div>
                  <div className="col-md-4">
                  <UMPTab img={Mesomorph} imgwidth='80' imgheight='80' text='Mesomorph' note='' flexcol className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 1)} fontSize={16} />

                  </div>
                  <div className="col-md-2"></div>
                  <div className="col-md-4"></div>
                  <div className="col-md-4">
                  <UMPTab img={Endomorph} imgwidth='80' imgheight='80' text='Endomorph' note='' flexcol className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 2)}  fontSize={16}/>

                  </div>
                  <div className="col-md-4"></div>

                </div>
              </div>

            </div>
          </div>
          <div className="col-md-6">
            <div className="preferred ump3">
              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Main Goal</TextCom>
              <UMPTab img={Loseweight} imgwidth='31' imgheight='31' text='Lose Weight' note='Drop extra pounds with ease' className={'maingoal'} onClick={() => MakeActive('.maingoal', 0)} />
              <UMPTab img={Weightgain} imgwidth='31' imgheight='31' text='Weight Gain' note='Get Lean and Strong' className={'maingoal'} onClick={() => MakeActive('.maingoal', 1)} />
              <UMPTab img={Bodybeauty} imgwidth='31' imgheight='31' text='Body Beauty' note='Stay in Shape' className={'maingoal'} onClick={() => MakeActive('.maingoal', 2)} />

            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
         <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
        <Link to={'/app/ump-4'}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </Link>
      </div>
    </StyledUMP2>
  )
}
export { UMP3 }