import { useEffect, useLayoutEffect, useState } from "react"
import { Link, Outlet, redirect } from "react-router-dom"
import { FaRegBell } from "react-icons/fa"
import { AiOutlineSearch, AiOutlineQuestionCircle } from "react-icons/ai"
import { GiCutDiamond } from 'react-icons/gi'
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaCarRear } from "react-icons/fa6";
import { IoMusicalNotes } from "react-icons/io5";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { MdOutlineComputer } from "react-icons/md";
import { LefColumn, ButtonCom, CheckMediaWidth, TextCom, RightSideChatActivity } from "../../component";
import { StyledProfileRoot } from "../../theme";
import MyanmarFlag from '../../../assets/myanmarflag.svg'
import bmiImage from '../../../assets/bmiImage.svg'
import AungAung from '../../../assets/aungaung.svg'
import { BiRightArrowAlt } from "react-icons/bi";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import { AiOutlineHome } from "react-icons/ai";
import { onMessageListener } from "../../firebase"
import Swal from "sweetalert2"
{/* <FaCarRear /> */ }
{/* <IoMusicalNotes /> */ }
export async function loader() {
  const checkLoggedIn = localStorage.getItem('token')
  console.log('checkLoggedIn :>> ', checkLoggedIn);
  if (checkLoggedIn === null) {
    return redirect('/')
  }
  return null;
}

const ProfileRoot = () => {
  const [dimensions, setDimensions] = useState(0);

  useEffect(() => {
    console.log("profile root")
    onMessageListener((payload) => {
      // toast("You received a notification!");
      console.log(payload);
      const Toast = Swal.mixin({
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        didOpen: (toast) => {
          toast.onmouseenter = Swal.stopTimer;
          toast.onmouseleave = Swal.resumeTimer;
        }
      });
      Toast.fire({
        icon: "",
        title: payload.notification.title,
        text : payload.notification.body,
      });
    });
  } ,[location])

  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])
  const FriendInfo = ({ img, name, online }) => {
    return (
      <div className="d-flex justify-content-between align-items-center mx-3 mb-3">
        <div className="d-flex justify-content-start align-items-center gap-3">
          <img src={img} alt="" />
          <TextCom color={'#D4AF37'}>{name}</TextCom>
        </div>
        <div className={`${online ? 'green' : 'red'}`}></div>
      </div>
    )
  }
  return (
    <StyledProfileRoot>
      <div className={`navbar`}>
        <div className="row w-100">
          <div className="col-md-4"></div>
          <div className="col-md-4">
            <div className="search">
              <input
                type="text"
                name="search"
                id="search"
                placeholder="Search"
              />
              <ButtonCom icon={<AiOutlineSearch fill="#D4AF37" size={30} />} className={'transparent'} />
            </div>
          </div>
          <div className="col-md-4">
            <div className="w-100 d-flex justify-content-end align-items-center gap-3">
            {/* <Link to="/app/search"><AiOutlineSearch fill="#D4AF37" size={30} /></Link> */}
              <Link to="/notifications"><FaRegBell fill="#D4AF37" size={30} /></Link>
              <img src={MyanmarFlag} alt="" className="img-fluid" style={{ maxWidth: '10%' }} />
              <TextCom color='white'>Logo</TextCom>
            </div>
          </div>
        </div>
      </div>

      <div className="container-fluid overflow-hidden">
        <div className="row">
          <div className={`${CheckMediaWidth() ? 'col-md-3' : 'col-md-2'} position-relative`}>
            <LefColumn />
          </div>
          <div className={`${CheckMediaWidth() ? 'col-md-6' : 'col-md-7'} outlet`} style={{ height: `${Number(dimensions) - 70}px` }}>

            <Outlet />

          </div>

          <div className={`col-md-3`}>
            <RightSideChatActivity />
          </div>

        </div>
      </div>
    </StyledProfileRoot>
  )
}
export { ProfileRoot }