import { Link } from "react-router-dom"
import { PageHeader, TextCom,ButtonCom } from "../../../component"
import { StyledUMP1 } from "../../../theme"

const UMP1 = () => {

  return (
    <StyledUMP1>
      <PageHeader />
      <div className="form">
        <TextCom align={'center'} color={'#D4AF37'} className={'mb-4 mt-4 fw-bold'} size={'20'}>Body Measurement</TextCom>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Height :</TextCom>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                  <TextCom color={'#D4AF37'}>ft</TextCom>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Age :</TextCom>
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between custom-select">
                <TextCom color={'#D4AF37'}>Gender :</TextCom>
                <select name="gender" id="gender">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Neck :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Waist :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Shoulders :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
            </div>
            <div className="col-md-1"></div>
            <div className="col-md-5">
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Thigh :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
</div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Calf :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
               
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Arms :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Chest :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Butt :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
              <div className="flex-input d-flex justify-content-between">
                <TextCom color={'#D4AF37'}>Wrist :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>
                
                <div className="input-style" style={{width:'75%'}}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
                <TextCom color={'#D4AF37'}>in</TextCom>
              </div>
              </div>
            </div>
              <div className="d-flex justify-content-center align-items-center my-3">
                <Link to={'/app/ump-2'}>
                <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
                </Link>
              </div>
          </div>
        </div>
      </div>
    </StyledUMP1>
  )
}
export { UMP1 }