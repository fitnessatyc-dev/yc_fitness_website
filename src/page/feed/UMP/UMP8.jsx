import { useEffect,useState } from "react"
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


const UMP8 = () => {
  const navigate = useNavigate()
  const [matches, setMatches] = useState(false);
  useEffect(()=>{
    const query = `(max-width: ${import.meta.env.VITE_STANDARD_BREAKPOINT}px)`;
    const media = window.matchMedia(query);
    if (media.matches !== matches) {
        setMatches(media.matches);
    }
    const listener = () => setMatches(media.matches);
    window.addEventListener('resize', listener);
    // return () => window.removeEventListener('resize', listener);
  },[])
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
            <div className="physical ump8">
              <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Daily water intake</TextCom>
              <UMPTab img={UMP81} imgwidth='31' imgheight='31' text='I only have coffee or tea' note='' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 0)} />
              <UMPTab img={UMP82} imgwidth='31' imgheight='31' text='About 2 glasses' note='' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 1)} />
              <UMPTab img={UMP83} imgwidth='31' imgheight='31' text='2 - 6 glasses' note='' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 2)} />
              <UMPTab img={UMP84} imgwidth='31' imgheight='31' text='More than 6 glasses' note='' className={'physicaltab'} onClick={() => MakeActive('.physicaltab', 3)} />

            </div>
          </div>
          <div className="col-md-6">
            <div className="container-fluid h-100">
              <div className="col-md-12">
                <div className="preferred ump8-1">
                  <TextCom color={'#D4AF37'} align={'center'}>Weight</TextCom>
                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Current Weight :</TextCom>
                    <div className="input-style">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                      />
                    </div>
                  </div>
                  <div className="flex-input">
                    <TextCom color={'#D4AF37'}>Ideal Weight :</TextCom>
                    <div className="input-style">
                      <input
                        type="text"
                        id="yoe"
                        name="yoe"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="preferred ump8-2 h-100">
                  <TextCom color={'#D4AF37'} align={'center'} className={'mb-4 fw-bold'}>Your proficient Level</TextCom>
                  <UMPTab img={UMP85} imgwidth='26' imgheight='26' text='Beginner' note='' className={'preferredtab'} onClick={() => MakeActive('.preferredtab', 0)} />
                  <UMPTab img={UMP86} imgwidth='26' imgheight='26' text='Advanced' note='' className={'preferredtab'} onClick={() => MakeActive('.preferredtab', 1)} />
                  <UMPTab img={UMP87} imgwidth='26' imgheight='26' text='Professional' note='' className={'preferredtab'} onClick={() => MakeActive('.preferredtab', 2)} />
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center gap-4 mt-4">
         <ButtonCom className='px-5 py-2' onClick={()=>goBack()}>Previous</ButtonCom>
        <Link to={'/app/ump-9'}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </Link>
      </div>
    </StyledUMP2>
  )
}
export { UMP8 }