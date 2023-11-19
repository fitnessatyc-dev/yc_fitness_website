import { PageHeader, TextCom } from "../../component"
import { StyledaddWater } from "../../theme/page/feed"
import PlusButton from '../../../assets/plusbutton.svg'
const AddWater = () => {

  const WaterFillFunc = ()=>{
    const style = document.createElement('style');
  }
  return (
    <StyledaddWater>
      <PageHeader header={'Track Your Water'} />
      <div className="container-fluid">
        <div className="d-flex justify-content-center align-items-center gap-2 flex-column">
          <TextCom color='#D4AF37' size={52}>250</TextCom>
          <TextCom color='#D4AF37'>of 3000 ml</TextCom>
          <div id="banner">
            <div className="fill">
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns: xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="300px" height="300px" viewBox="0 0 300 300" enable-background="new 0 0 300 300" xml: space="preserve">
                <path fill="#04ACFF" id="waveShape" d="M300,300V2.5c0,0-0.6-0.1-1.1-0.1c0,0-25.5-2.3-40.5-2.4c-15,0-40.6,2.4-40.6,2.4
	c-12.3,1.1-30.3,1.8-31.9,1.9c-2-0.1-19.7-0.8-32-1.9c0,0-25.8-2.3-40.8-2.4c-15,0-40.8,2.4-40.8,2.4c-12.3,1.1-30.4,1.8-32,1.9
	c-2-0.1-20-0.8-32.2-1.9c0,0-3.1-0.3-8.1-0.7V300H300z"/>
              </svg>
            </div>
          </div>
          <TextCom color='#D4AF37'>No Water Today?</TextCom>
          <TextCom color='#D4AF37'>Let's Drink</TextCom>
          <div className="cursor-pointer">
            <img src={PlusButton} alt="" width="40px" height="40px" onClick={()=> WaterFillFunc()}/>
          </div>
        </div>
      </div>
    </StyledaddWater>
  )
}
export { AddWater }