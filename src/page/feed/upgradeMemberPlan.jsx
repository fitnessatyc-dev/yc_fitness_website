import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { MemberPlanCard, PageHeader } from "../../component"
import { StyledUpgradeMemberPlan } from "../../theme"

const UpgradeMemberPlan = () => {
  const [state,setState]=useState()
  const location = useLocation()
  useEffect(()=>{
    setState(location.state?.from ? location.state.from : false)
  },[])
  console.log('state', state)
  return (
    <StyledUpgradeMemberPlan className="container-fluid">
      <PageHeader text={'Choose Member Plan'} />
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-md-3 mb-3">
            <MemberPlanCard from={state}/>
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard from={state}/>
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard from={state}/>
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard from={state}/>
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard from={state}/>
          </div>
        </div>
      </div>
    </StyledUpgradeMemberPlan>
  )
}

export { UpgradeMemberPlan }