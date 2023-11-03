import {IoMdCheckmark} from 'react-icons/io'
import{RxCross2} from 'react-icons/rx'
import { StyledMemberPlanCard } from "../theme"
import { ButtonCom } from "./ButtonCom"
import { TextCom } from "./TextCom"
import { useNavigate } from 'react-router-dom'

const MemberPlanCard = ()=>{
  const navigate = useNavigate();
  return(
    <StyledMemberPlanCard>
    <TextCom align={'center'} color={'#D4AF37'} className='mb-3 mt-2'>Platinum</TextCom>
    <div style={{width:'100%',backgroundColor:'#D4AF37',paddingBlock:'4px'}}>
    <TextCom align={'center'}>MMK 5000/Month</TextCom>
    </div>
    <div className="px-3 mt-2">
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

    <div className="d-flex justify-content-center align-items-center mb-2">
    <ButtonCom className='px-4' onClick={()=>navigate('/app/ump-1')}>Upgrade</ButtonCom>
    </div>
    </div>
    </StyledMemberPlanCard>
  )

}
export {MemberPlanCard}