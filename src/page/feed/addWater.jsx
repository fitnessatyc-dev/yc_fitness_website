import { PageHeader, TextCom } from "../../component"
import { StyledaddWater } from "../../theme/page/feed"
import PlusButton from '../../../assets/plusbutton.svg'
import { useDispatch, useSelector } from "react-redux"
import { useEffect, useState } from "react"
import { addWaterChecks, checkDailyWater } from "../../store"
import { formatDate } from "../../utils"
import { Link } from "react-router-dom"
import { FaArrowLeftLong } from "react-icons/fa6"
import { useTheme } from "styled-components"

const AddWater = () => {
  const dispatch = useDispatch()
  const [data, setData] = useState()
  const [loading, setLoading] = useState(false)
  const userData = useSelector((state) => state.auth.user_data);
  const theme = useTheme();


  const WaterFillFunc = async (value) => {
    console.log(value, 'val')
    console.log(150 - (value * 10))
    const keyframes = `
    @keyframes fillAction {
      0% {
          transform: translate(0, 10px);
      }
      100% {
          transform: translate(0, ${150 - (value * 10)}px);
      }
  }
    `;
    console.log(keyframes, 'keyframes')
    // Create a style element
    const style = document.createElement('style');
    style.type = 'text/css';
    style.innerHTML = keyframes;

    // Append the style element to the document head
    document.head.appendChild(style);
  }

  const CallApi = async () => {
    const obj = {
      filters: `[('date','=','${formatDate()}'),('partner_id','=',${userData.partner_id})]`
    }
    const response = await dispatch(checkDailyWater(obj))
    console.log('water result', response)
    WaterFillFunc(response.payload.data.count)
    setData(response.payload.data)
  }
  const handleSubmit = async () => {
    setLoading(true)
    const addWater = await dispatch(addWaterChecks({ daily_water: 12 }))
    console.log('add water',addWater);
    if (addWater.meta.requestStatus === "fulfilled") {
      CallApi()
      setLoading(false)
    }
  }
  useEffect(() => {
    CallApi()
  }, [])



  return (
    <StyledaddWater>
      <Link to={'/app/training-center'} className='back-button'>
      <FaArrowLeftLong />
      <span>Back</span>
      </Link>
      <PageHeader header={'Track Your Water'} />
      <div className="container-fluid">
        <div className="d-flex justify-content-center align-items-center gap-2 flex-column">
          <TextCom color={theme.textColor} size={52}>{data?.count * 250}</TextCom>
          <TextCom color={theme.textColor}>of 3000 ml</TextCom>
          <div id="banner">
            <div className="fill">
              <svg version="1.1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" width="300px" height="300px" viewBox="0 0 300 300" enable-background="new 0 0 300 300" xml:space="preserve">
                <path fill="#04ACFF" id="waveShape" d="M300,300V2.5c0,0-0.6-0.1-1.1-0.1c0,0-25.5-2.3-40.5-2.4c-15,0-40.6,2.4-40.6,2.4
	c-12.3,1.1-30.3,1.8-31.9,1.9c-2-0.1-19.7-0.8-32-1.9c0,0-25.8-2.3-40.8-2.4c-15,0-40.8,2.4-40.8,2.4c-12.3,1.1-30.4,1.8-32,1.9
	c-2-0.1-20-0.8-32.2-1.9c0,0-3.1-0.3-8.1-0.7V300H300z"/>
              </svg>
            </div>
          </div>
          <TextCom color={theme.textColor}>No Water Today?</TextCom>
          <TextCom color={theme.textColor}>Let's Drink</TextCom>
          <div className={`cursor-pointer ${data?.count >= 12 || loading ? 'd-none' : ''}`}>
            <img src={PlusButton} alt="" width="40px" height="40px" onClick={() => handleSubmit()} />
          </div>
        </div>
      </div>
    </StyledaddWater>
  )
}
export { AddWater }