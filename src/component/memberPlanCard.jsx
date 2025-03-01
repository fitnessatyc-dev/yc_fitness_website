import { IoMdCheckmark } from 'react-icons/io'
import { RxCross2 } from 'react-icons/rx'
import { StyledMemberPlanCard } from "../theme"
import { ButtonCom } from "./ButtonCom"
import { TextCom } from "./TextCom"
import { useNavigate } from 'react-router-dom'
import { DelBackSlahN } from '../utils'
import { useDispatch } from 'react-redux'
import { PostMemberPlan } from '../store'

const MemberPlanCard = ({ data, from }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const ProsConsList = () => {
    const obj = []
    if (data.pros) {
      const datas = DelBackSlahN(data.pros);
      datas.map((item, idx) => {
        obj.push(
          <div className="d-flex justify-content-start align-items-center gap-2 mb-3" key={idx}>
            <div style={{ width: '25px', height: '25px' }}>
              <IoMdCheckmark fill='#D4AF37' size={25} />
            </div>
            <TextCom color={'#D4AF37'}>{item}</TextCom>
          </div>
        )
      })
    }
    if (data.cons) {
      const datas = DelBackSlahN(data.cons);
      datas.map((item, idx) => {
        obj.push(
          <div className="d-flex justify-content-start align-items-center gap-2 mb-3" key={item}>
            <div style={{ width: '25px', height: '25px' }}>
              <RxCross2 color='#D4AF37' size={25} />
            </div>
            <TextCom color={'#D4AF37'}>{item}</TextCom>
          </div>
        )
      })
    }
    return obj
  }
  const SavePlanID = (data) => {
    let obj = {
      member_plan_id: data.id,
      planName: data.member_type,
      cost: data.price,
      duration: data.duration,
    }
    dispatch(PostMemberPlan(obj))
  }
  return (
    <StyledMemberPlanCard>
      <TextCom as={'p'} align={'center'} color={'#D4AF37'} size={'20'} className='mb-3 mt-2 fw-bold'>{data.member_type}</TextCom>
      <div style={{ width: '100%', backgroundColor: '#D4AF37', paddingBlock: '4px' }}>
        <TextCom align={'center'}>MMK {data.price} / {data.duration}</TextCom>
      </div>
      <div className="px-3 mt-4 pro-cons-list" style={{height : "300px", overflowY : 'auto'}}>
        {ProsConsList()}
        
      </div>
      <div className="d-flex justify-content-center align-items-center my-4" onClick={() => SavePlanID(data)}>
          <ButtonCom className='py-2' onClick={() => navigate(from === 'upgrade' ? '/app/become-a-trainer' : from === 'shop' ? '/app/ump-9' : '/app/ump-1')} style={{ paddingInline: '45px' }}>Upgrade</ButtonCom>
        </div>
    </StyledMemberPlanCard>
  )

}
export { MemberPlanCard }