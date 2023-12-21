import {IoMdCheckmark} from 'react-icons/io'
import{RxCross2} from 'react-icons/rx'
import { StyledMemberPlanCard } from "../theme"
import { ButtonCom } from "./ButtonCom"
import { TextCom } from "./TextCom"
import { useNavigate } from 'react-router-dom'

const MemberPlanCard = ({from})=>{
  const navigate = useNavigate();
  // console.log('from', from)
  return(
    <StyledMemberPlanCard>
    <TextCom as={'p'} align={'center'} color={'#D4AF37'} size={'20'} className='mb-3 mt-2 fw-bold'>Platinum</TextCom>
    <div style={{width:'100%',backgroundColor:'#D4AF37',paddingBlock:'4px'}}>
    <TextCom align={'center'}>MMK 5000/Month</TextCom>
    </div>
    <div className="px-3 mt-4">
    <div className="d-flex justify-content-start align-items-center gap-2 mb-3">
    <IoMdCheckmark fill='#D4AF37' size={25}/>
    <TextCom color={'#D4AF37'}>Social Media</TextCom>
    </div>

    <div className="d-flex justify-content-start align-items-center gap-2 mb-3">
    <IoMdCheckmark fill='#D4AF37' size={25}/>
    <TextCom color={'#D4AF37'}>Social Media</TextCom>
    </div>

    <div className="d-flex justify-content-start align-items-center gap-2 mb-3">
    <IoMdCheckmark fill='#D4AF37' size={25}/>
    <TextCom color={'#D4AF37'}>Social Media</TextCom>
    </div>

    <div className="d-flex justify-content-center align-items-center my-4">
    <ButtonCom className='py-2' onClick={()=>navigate( from === 'upgrade' ? '/app/become-a-trainer' : from ==='shop'? '/app/ump-9' : '/app/ump-1')} style={{paddingInline:'45px'}}>Upgrade</ButtonCom>
    </div>
    </div>
    </StyledMemberPlanCard>
  )

}
export {MemberPlanCard}