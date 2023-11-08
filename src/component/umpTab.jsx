import { StyledUMPTab } from "../theme"
import { TextCom } from "./TextCom"
const UMPTab = ({ img, imgwidth, imgheight, text, note,tabClass,fontSize, flexcol,className,...props }) => {
  return (
    <StyledUMPTab {...props}>
      <div className={`${className}`}>
      <div className={`tab ${flexcol && 'flexcol'} ${tabClass}`}>
      {img && <img src={img} alt="" width={imgwidth || '30px'} height={imgheight || '30px'} />}  
        <div>
          <TextCom size={`${fontSize ? fontSize: 18}`}>{text}</TextCom>
          {
            note &&
            <TextCom size={16}>{note}</TextCom>
          }
        </div>
      </div>
      </div>
    </StyledUMPTab>
  )
}
const MakeActive = (catchClass,id,multiselect =false)=>{
  let selectDiv = document.querySelectorAll(catchClass)
  if(!multiselect){
    for(let i=0;i<selectDiv.length;i++){
      if(selectDiv[i].classList.contains('active')){
        selectDiv[i].classList.remove('active')
      }
    }
  }
  selectDiv[id].classList.toggle('active')
}
export { UMPTab,MakeActive }