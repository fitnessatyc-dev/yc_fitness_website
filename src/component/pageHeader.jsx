import { TfiHeadphoneAlt } from 'react-icons/tfi'
import { TextCom } from "./TextCom"
const PageHeader = ({text}) => {
  return (
    <>
      <div className="container-fluid d-flex justify-content-between align-items-center mb-5">
        <TextCom color={'#D4AF37'} size={24}>YC Fitness</TextCom>
        <div className="d-flex justify-content-center align-items-center gap-2">
          <TextCom color={'#D4AF37'}>Support</TextCom>
          <div className="d-flex justify-content-center align-items-center" 
          style={{backgroundColor:'#D4AF37',width:'30px',height:'30px',padding:'5px',borderRadius:'50%'}}>
            <TfiHeadphoneAlt />
          </div>
        </div>
      </div>
      {
        text &&
        <div className="container-fluid">
          <TextCom color={'#D4AF37'} size={'20'} className='mb-3'>{text}</TextCom>
        </div>
      }
    </>
  )

}

export { PageHeader }