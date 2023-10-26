import { Link } from "react-router-dom"
import { StyledUMP2 } from "../../../theme"
import { TextCom, PageHeader, ButtonCom, UMPTab, UmpNofillTab, MakeActive } from "../../../component"
import EWallet from '../../../../assets/e-wallet.svg'
import BankAccount from '../../../../assets/bank-account.svg'
import Kbzpay from '../../../../assets/kbzpay.svg'
import CBpay from '../../../../assets/cbpay.svg'
import Wavepay from '../../../../assets/wavepay.svg'
import Ayapay from '../../../../assets/ayapay.svg'
import Kbzbank from '../../../../assets/kbzbank.svg'
import Ayabank from '../../../../assets/ayabank.svg'


const UMP9 = () => {
  return (
    <StyledUMP2>
      <div className="mb-4">
        <PageHeader text={'Choose One of The Following'} />
      </div>
      <div className="physical">
        <TextCom color={'#D4AF37'} align={'center'} className={'mb-4'}>Confirm Transaction Via</TextCom>
        <div className="d-flex flex-column justify-content-start align-items-left gap-4">
          <div>
            <div className="d-flex justify-content-start align-items-center gap-3 mb-4">
              <img src={EWallet} width={25} height={25} alt="" />
              <TextCom color={'#D4AF37'}>E-wallet (recommended)</TextCom>
            </div>
            <div className="container">
              <div className="row">
                <div className="col-md-2">
                  <UmpNofillTab text={'Kpay'} image={Kbzpay} imgwidth='50' imgheight='50'/>
                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'CB pay'} image={CBpay}imgwidth='50' imgheight='50' />
                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'Wave pay'} image={Wavepay} imgwidth='50' imgheight='50'/>
                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'AYA pay'} image={Ayapay} imgwidth='50' imgheight='50'/>
                </div>
              </div>
            </div>
          </div>
          <div>
            <div className="d-flex justify-content-start align-items-center gap-3 mb-4">
              <img src={BankAccount} width={25} height={25} alt="" />
              <TextCom color={'#D4AF37'}>Bank Account</TextCom>
            </div>
            <div className="container">
              <div className="row">
                <div className="col-md-2">
                  <UmpNofillTab text={'KBZ Bank'} image={Kbzbank} imgwidth='50' imgheight='50'/>

                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'CB Bank'} image={CBpay} imgwidth='50' imgheight='50'/>

                </div>
                <div className="col-md-2">
                  <UmpNofillTab text={'AYA Bank'} image={Ayabank} imgwidth='50' imgheight='50'/>

                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="d-flex justify-content-center align-items-center gap-4">
    <ButtonCom className='px-5 py-2'>Previous</ButtonCom>
    <Link to={'/app/ump-9'}>
    <ButtonCom className='px-5 py-2'>Next</ButtonCom>
    </Link>
    </div> */}
    </StyledUMP2>
  )
}
export { UMP9 }