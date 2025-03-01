import { useEffect, useLayoutEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { MemberPlanCard, PageHeader } from "../../component"
import { StyledUpgradeMemberPlan } from "../../theme"
import { useDispatch, useSelector } from "react-redux"
import { memberPlanDuration, memberPlanType } from "../../store"
import { MdOutlineManageHistory } from "react-icons/md";

const UpgradeMemberPlan = () => {
  const dispatch = useDispatch()
  const [Result, setResult] = useState([])
  const [state, setState] = useState()
  const location = useLocation()
  const userData = useSelector((state) => state.auth.user_data);

  useLayoutEffect(() => {
    const CallApi = async () => {
      let final = []
      const [result, result2] = await Promise.all([
        dispatch(memberPlanType()),
        dispatch(memberPlanDuration())
      ])
      result.payload.forEach(item2 => {
        result2.payload.forEach(item => {
          if (item.id === item2.duration_id) {
            final.push({ ...item2, duration: item.name })
          }
        })
      });
      if (location.state?.from === undefined) {
        final = final.filter((val) => val.data_type === 'member');
      } else if(location.state?.from === 'shop'){
        final = final.filter((val) => val.data_type === 'shop');
      }
       else {
        final = final.filter((val) => val.data_type === 'trainer');
      }
      setResult(final)
      return
    }

    CallApi()
    setState(location.state?.from ? location.state.from : false)
  }, [])

  return (
    <StyledUpgradeMemberPlan className="container-fluid">
      <PageHeader text={'Choose Member Plan'} />
      <div className="d-flex my-3 justify-content-end">
        {
          state === 'shop' &&
          <Link to={`/app/rentHistory/${userData.partner_id}`} className="p-1 rounded" style={{whiteSpace : 'nowrap', color : 'black',backgroundColor : '#D4AF37'}}>
            <MdOutlineManageHistory  size={25} style={{marginRight : '5px'}}/>
            Rent History</Link>
        }
        {
          !state && 
          <Link to={`/app/memberHistory/${userData.partner_id}`} className="p-1 rounded" style={{whiteSpace : 'nowrap', color : 'black',backgroundColor : '#D4AF37'}}>
            <MdOutlineManageHistory  size={25} style={{marginRight : '5px'}}/>
            Member History</Link>
        }
        
      </div>
      <div className="container-fluid mt-3">
        <div className="row">
          {Result &&
            Result.map((item, idx) => (
              <div className="col-md-3 mb-3" key={idx}>
                <MemberPlanCard data={item} from={state} />
              </div>
            ))
          }
        </div>
      </div>
    </StyledUpgradeMemberPlan>
  )
}

export { UpgradeMemberPlan }