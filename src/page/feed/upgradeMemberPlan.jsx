import { useEffect, useLayoutEffect, useState } from "react"
import { Link, useLocation } from "react-router-dom"
import { MemberPlanCard, PageHeader } from "../../component"
import { StyledUpgradeMemberPlan } from "../../theme"
import { useDispatch, useSelector } from "react-redux"
import { memberPlanDuration, memberPlanType } from "../../store"
import { MdOutlineManageHistory } from "react-icons/md";
import { FaArrowLeftLong } from "react-icons/fa6"
import { useTheme } from "styled-components"

const UpgradeMemberPlan = () => {
  const dispatch = useDispatch()
  const [Result, setResult] = useState([])
  const [state, setState] = useState()
  const [isUpgrading, setIsUpgrading] = useState(false)
  const location = useLocation()
  const userData = useSelector((state) => state.auth.user_data);
  const theme = useTheme()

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
    setIsUpgrading(location.state === "upgradeMember" ? true : false)
    console.log('location', location.state)
  }, [])

  return (
    <StyledUpgradeMemberPlan className="container-fluid">
      <Link to={'/app/training-center'} className='back-button'>
      <FaArrowLeftLong />
      <span>Back</span>
      </Link>
      <PageHeader text={'Choose Member Plan'} />
      <div className="d-flex my-3 justify-content-end">
        {
          state === 'shop' &&
          <Link to={`/app/rentHistory/${userData.partner_id}`} className="p-1 rounded" style={{whiteSpace : 'nowrap', color : 'black',backgroundColor : theme.primary}}>
            <MdOutlineManageHistory  size={25} style={{marginRight : '5px'}}/>
            Rent History</Link>
        }
        {
          !state && 
          <Link to={`/app/memberHistory/${userData.partner_id}`} className="p-1 rounded" style={{whiteSpace : 'nowrap', color : 'black',backgroundColor : theme.primary}}>
            <MdOutlineManageHistory  size={25} style={{marginRight : '5px'}}/>
            Member History</Link>
        }
        
      </div>
      <div className="container-fluid mt-3">
        <div className="row">
          {Result &&
            Result.map((item, idx) => (
              <div className="col-md-3 mb-3" key={idx}>
                <MemberPlanCard data={item} from={state} isUpgrading={isUpgrading}/>
              </div>
            ))
          }
        </div>
      </div>
    </StyledUpgradeMemberPlan>
  )
}

export { UpgradeMemberPlan }