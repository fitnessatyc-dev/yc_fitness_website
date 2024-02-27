import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import InputFiles from 'react-input-files';
import { useDispatch, useSelector } from 'react-redux';
import { GiCutDiamond, GiWeightLiftingUp } from 'react-icons/gi'
import { IoArrowRedoOutline } from "react-icons/io5";
import { CgGym } from "react-icons/cg";
import { BiWorld } from "react-icons/bi";
import { HiPencil } from "react-icons/hi";
import { IoCartOutline } from "react-icons/io5";
import { TiTick } from "react-icons/ti";
import { CiSquarePlus } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { BsThreeDotsVertical } from "react-icons/bs";
import ProfileBg from '../../assets/profilebg.svg'
import ProfileImg from '../../assets/profileimg.svg'
import { AiFillGold } from "react-icons/ai";
import { TextCom } from './TextCom';
import { ButtonCom } from './ButtonCom';
import { StyledProfileBlock } from '../theme';
import { GetUser, PostUser, forgotPassword, otpValidate } from '../store';


const ProfileBlock = () => {
  const userData = useSelector((state) => state.auth.user_data);
  const [coverImg, setCoverImg] = useState(userData?.cover_photo);
  const [backgroundImg, setBackgroundImg] = useState(userData?.image_1920)
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [data, setData] = useState({
    name: null,
    bio: null,
    cover_photo: null,
    image_1920: null
  })
  useEffect(() => {
    dispatch(GetUser(userData?.id))
  }, [])
  const ShowPopup = async () => {
    const res = await dispatch(forgotPassword({ phone: userData.phone }));

    Swal.fire({
      title: "We send OTP to your phone number",
      text: "Are you sure? you won't be able to revert this! ",
      icon: "warning",
      input: 'text',
      inputAutoFocus: true,
      inputAttributes: {
        autocapitalize: "off"
      },
      showLoaderOnConfirm: true,

      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes",
      preConfirm: async (otp) => {
        try {
          const obj = { otp, to_remove_user: true }
          const res = await dispatch(otpValidate(obj))
          if (res.payload.isFullFilled === true) return navigate('/login', { state: 'Account Deleted Successfully' })
          // return response.json();
        } catch (error) {
          Swal.showValidationMessage(`
            Request failed: ${error}
          `);
        }
      },
      allowOutsideClick: () => !Swal.isLoading()
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: `Successfully Deleted`,
        });
      }
    })
  }
  const CheckRole = _ => {
    const role = userData?.member_plan_id?.member_type;
    if (!role) return <></>;
    if (role === 'Gold') {
      return <AiFillGold fill="#ffd500 " />
    } else if (role === 'Diamond') {
      return <GiCutDiamond fill="#ffd500 " />
    }
  }
  const layerAdd = (from) => {
    const layerAdd = document.querySelector('.layerAdd')
    if (from === 'none') {
      layerAdd.classList.remove('hoverEff')
    } else {
      layerAdd.classList.toggle('hoverEff')

    }
  }

  const EditProfileName = (from) => {
    const InputFucBlock = document.querySelector('.input-name-func-block')
    const InputBioFucBlock = document.querySelector('.input-bio-func-block')
    switch (from) {
      case 'nameChange':
        InputFucBlock.classList.toggle('d-none')
        layerAdd('nameChange')
        break;
      case 'bioChange':
        InputBioFucBlock.classList.toggle('d-none')
        layerAdd('bioChange')
        break;
      case null:
        InputFucBlock.classList.add('d-none')
        InputBioFucBlock.classList.add('d-none')
        layerAdd('none')
        break;
      default:
        break;
    }
  }
  const UploadFunc = async (toload, cb) => {
    await new Promise((resolve, reject) => {
      let fileReader = new FileReader()
      fileReader.readAsDataURL(toload);
      fileReader.onload = async function (fileLoadedEvent) {
        let base64File = fileLoadedEvent.target.result
        await cb({ 0: base64File })
        resolve();
        // setuploadFile({ ...uploadFile, [toload.name]: base64File })
      }
    })
  }

  const ChangeBase64 = async (files, from) => {
    for (let i = 0; files.length > i; i++) {
      const fileToLoad = files[i];
      await UploadFunc(fileToLoad, async (res) => {
        // setuploadFile({ ...uploadFile, ...res })
        if (from === 'cover_photo') {
          setData({ ...data, cover_photo: res[0] })
          sendReq(from, res[0])
        } else {
          sendReq(from, res[0])
          setData({ ...data, image_1920: res[0] })
        }
      })
    }
  }
  async function sendReq(from, img) {
    let obj = {
      userId: userData?.id
    }
    console.log(from, 'from')
    console.log('data', data)
    if (from === 'name') {
      obj.name = data.name
    } else if (from === 'bio') {
      obj.bio = data.bio
    } else if (from === 'cover_photo') {
      setCoverImg('')
      obj.cover_photo = img?.split(',')[1]
    } else {
      setBackgroundImg("")
      obj.image_1920 = img?.split(',')[1]
    }
    const result = await dispatch(PostUser(obj));
    console.log('rsssss', result);
    setCoverImg(result.payload.data.cover_photo)
    setBackgroundImg(result.payload.data.image_1920)

    dispatch(GetUser(userData?.id))
    EditProfileName(null)
  }

  return (
    <StyledProfileBlock>
      <div className="banner">
        <img src={coverImg} alt="" className='w-100' />
        <div className='overlay-bgimg'>
          <InputFiles accept='.jpg,.jpeg,.png' style={{ width: '100%', height: '100%' }} onChange={files => [ChangeBase64(files, 'cover_photo')]}>
            <div className="content d-flex justify-content-center align-items-center h-100">
              <CiSquarePlus size={25} />
            </div>
          </InputFiles>
        </div>
      </div>
      <div className="profile-info">
        <div className="d-flex justify-content-start align-items-center gap-4 mb-3">
          <div className="profile-img cursor-pointer">
            <img src={backgroundImg} alt="" width={100} height={100} />
            <div className="overlay-profileimg">
              <InputFiles tabindex='1' accept='.jpg,.jpeg,.png' style={{ width: '100%', height: '100%' }} onChange={files => [ChangeBase64(files, 'image_1920')]}>
                <div className="content d-flex justify-content-center align-items-center h-100">
                  <CiSquarePlus size={25} />
                </div>
              </InputFiles>
            </div>
          </div>
          <div className='layerAdd' onClick={() => EditProfileName(null)} />
          <div>
            <div className='position-relative'>
              <div className="position-absolute">
                <div className="input-name-func-block d-none" style={{ zIndex: 5 }}>
                  <div className="input-style w-100">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      autoComplete='off'
                      className='w-100'
                      onChange={(e) => setData({ ...data, name: e.target.value })}
                    />
                  </div>
                  <div className="profile-name-function-block">
                    <div className="d-flex justify-content-center align-items-center gap-2">
                      <div className="tick-border" onClick={() => sendReq('name')}>
                        <TiTick size={26} fill='#D4AF37' />
                      </div>
                      <div className="cross-border" onClick={() => EditProfileName('nameChange')}>
                        <RxCross2 size={24} color='#D4AF37' />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="input-bio-func-block d-none" style={{ zIndex: 5, marginTop: '10px' }}>
                  <div className="input-style w-100">
                    <input
                      type="text"
                      id="bio"
                      name="bio"
                      autoComplete='off'
                      className='w-100'
                      onChange={(e) => setData({ ...data, bio: e.target.value })}
                    />
                  </div>
                  <div className="profile-name-function-block">
                    <div className="d-flex justify-content-center align-items-center gap-2">
                      <div className="tick-border" onClick={() => sendReq('bio')}>
                        <TiTick size={26} fill='#D4AF37' />
                      </div>
                      <div className="cross-border" onClick={() => EditProfileName('bioChange')}>
                        <RxCross2 size={24} color='#D4AF37' />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="d-flex justify-content-start profile-name align-items-center gap-1">
                <TextCom color={'#D4AF37'} size={20} className={'fw-bold'}>{userData?.name}</TextCom>
                {CheckRole()}
                <HiPencil fill='#D4AF37' className='cursor-pointer' onClick={() => EditProfileName('nameChange')} />
              </div>
            </div>


            <div className="d-flex justify-content-start align-items-center gap-1 mb-3">
              <TextCom color={'#D4AF37'} size='16'>{userData?.bio || 'No bio yet'}</TextCom>
              <HiPencil fill='#D4AF37' className='cursor-pointer' onClick={() => EditProfileName('bioChange')} />
            </div>
            <div className="d-flex justify-content-start align-items-center gap-1">
              <ButtonCom className='px-3'>Edit Profile</ButtonCom>
              <ButtonCom icon={<IoArrowRedoOutline size={23} />} />
              <div className='parent-setting'>
                <BsThreeDotsVertical fill='#D4AF37' size={25} />
                <div className='setting cursor-pointer'>
                  <TextCom size='16' className={'mx-4 my-1'} onClick={() => ShowPopup()}>Delete</TextCom>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center">
          <div className='d-flex justify-content-left align-items-center gap-5'>
            <div className="d-flex justify-content-left align-items-center flex-column">

              <TextCom color={'#D4AF37'} size={23}>{userData?.total_friend}</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Friend</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={'#D4AF37'} size={23}>{userData?.total_social_post}</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Posts</TextCom>
            </div>
            <div className="d-flex justify-content-left align-items-center flex-column">
              <TextCom color={'#D4AF37'} size={23}>{userData?.total_shop_post}</TextCom>
              <TextCom color={'#D4AF37'} size={16}>Shop Posts</TextCom>
            </div>
          </div>
          <div className='d-flex justify-content-center align-items-center gap-3'>
            <Link to={'/profile/fitness'}>
              <ButtonCom icon={<CgGym size={25} />} className='p-1'>Fitness</ButtonCom>
            </Link>
            <Link to={'/profile'}>
              <ButtonCom icon={<BiWorld size={25} />} className='p-1'>Social</ButtonCom>
            </Link>
            <Link to={'/profile/shop'}>
              <ButtonCom icon={<IoCartOutline size={25} />} className='p-1'>&nbsp;&nbsp;Shop&nbsp;&nbsp;</ButtonCom>
            </Link>
          </div>
        </div>
      </div>
    </StyledProfileBlock>
  )
}
export { ProfileBlock }