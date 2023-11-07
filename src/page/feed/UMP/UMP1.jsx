import { Link } from "react-router-dom"
import { PageHeader, TextCom, ButtonCom, CheckMediaWidth } from "../../../component"
import { StyledUMP1 } from "../../../theme"

const UMP1 = () => {

  return (
    <StyledUMP1 className="container-fluid">
      <PageHeader />
      <div className="form">
        <div className={`${CheckMediaWidth ? 'mb-3' : ''}`}>
        <TextCom align={'center'} color={'#D4AF37'} className={`${CheckMediaWidth ? 'mb-4 mt-4 ' : ''} fw-bold`}  size={20} smallsize={16}>Body Measurement</TextCom>
        </div>
        <div className="container">
          <div className="row">
            <div className="col-md-6">
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Height :</TextCom>

                <div className="input-style" style={{ width: '52%' }}>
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
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={`${20}`}>Age :</TextCom>
                <div className="input-style" style={{ width: '52%' }}>
                  <input
                    type="text"
                    id="yoe"
                    name="yoe"
                  />
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2 custom-select">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Gender :</TextCom>
                <select name="gender" id="gender">
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </select>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Neck :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}  size={20} smallsize={16}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Waist :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Shoulders :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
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
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Thigh :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Calf :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Arms :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Chest :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'}  size={20} smallsize={16}>Butt :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
                    <input
                      type="text"
                      id="yoe"
                      name="yoe"
                    />
                  </div>
                  <TextCom color={'#D4AF37'}>in</TextCom>
                </div>
              </div>
              <div className="flex-input d-flex justify-content-between margin-for-fill pb-2">
                <TextCom color={'#D4AF37'} size={20} smallsize={16}>Wrist :</TextCom>
                <div className="d-flex justify-content-end align-items-end" style={{ width: '68%' }}>

                  <div className="input-style" style={{ width: '75%' }}>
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
          </div>
        </div>
      </div>
      <div className="d-flex justify-content-center align-items-center my-3">
        <Link to={'/app/ump-2'}>
          <ButtonCom className='px-5 py-2'>&nbsp;&nbsp;Next&nbsp;&nbsp;</ButtonCom>
        </Link>
      </div>
    </StyledUMP1>
  )
}
export { UMP1 }