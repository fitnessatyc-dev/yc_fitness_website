import { MemberPlanCard, PageHeader } from "../../component"
import { StyledUpgradeMemberPlan } from "../../theme"

const UpgradeMemberPlan = () => {
  return (
    <StyledUpgradeMemberPlan className="container-fluid">
      <PageHeader text={'Choose Member Plan'} />
      <div className="container-fluid mt-3">
        <div className="row">
          <div className="col-md-3 mb-3">
            <MemberPlanCard />
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard />
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard />
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard />
          </div>
          <div className="col-md-3 mb-3">
            <MemberPlanCard />
          </div>
        </div>
      </div>
    </StyledUpgradeMemberPlan>
  )
}

export { UpgradeMemberPlan }