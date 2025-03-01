import { useState, useLayoutEffect, useEffect } from "react";
import PureModal from 'react-pure-modal';
import ImageUploading from 'react-images-uploading';
import { BiRightArrowAlt } from "react-icons/bi";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { IoMusicalNotes } from "react-icons/io5";
import { FaCarRear } from "react-icons/fa6";
import { PiBowlFood } from "react-icons/pi";
import { RiBook2Line } from "react-icons/ri";
import { IoTrashBin } from "react-icons/io5";
import { RxCross2 } from 'react-icons/rx'
import { MdCancel } from 'react-icons/md'
import { MdOutlineComputer } from "react-icons/md";
import { FaArrowUp } from "react-icons/fa";
import { HiPencil } from "react-icons/hi";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { ImNewspaper } from "react-icons/im";
import { TbHomePlus, TbHome } from "react-icons/tb";
import { AiOutlineSearch } from "react-icons/ai"
import { ImStarEmpty } from "react-icons/im";
import { ImStarFull } from "react-icons/im";
import AungAung from '../../../assets/aungaung.svg'


import { StyledShop } from "../../theme"
import { TextCom, CheckMediaWidth, ButtonCom, RightSideChatActivity } from "../../component"
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAllShopList, createShop, updateShop, deleteShop } from "../../store";

const Shop = () => {
  //shop_request_id
  const userData = useSelector((state) => state.auth.user_data)
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [dimensions, setDimensions] = useState(0);
  const [shopList, setShopList] = useState([]);
  const [hadShop, sethadShop] = useState(false)
  const [shopName, setShopName] = useState('');
  const [images, setImages] = useState([]);
  const [isCreate, setIsCreate] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const [editID, setEditID] = useState(null)
  useLayoutEffect(() => {
    function updateSize() {
      setDimensions(window.innerHeight);
    }
    window.addEventListener("resize", updateSize);
    updateSize();
    return () => window.removeEventListener("resize", updateSize);
  }, [])
  const CallFunc = async (search) => {
    var obj 
    if(search && search  !== ""){
      obj = {
        filters: `['|','|',('partner_id.client_code','=','${search}'),('partner_id.name','=','${search}'),('name','ilike','${search}')]`,
        offset: 0,
        limit: 0,
        order: "create_date desc"
      }
    }else{
      obj = {
        offset: 0,
        limit: 0,
        order: "create_date desc"
      }
    }
    
    const resShop = await dispatch(getAllShopList(obj));
    if (resShop.payload.isFullFilled) {
      console.log('resShop.payload.', resShop.payload)
      await setShopList(resShop.payload.data.results)
    }
    // resShop.payload.data.results
    // console.log(item.partner_id, 'asdf');
  }
  useLayoutEffect(() => {
    shopList.filter((item) => {

      if (item.partner_id.id === userData.partner_id) {
        setShopName(item.name)
        setEditID(item.id);
        setImages([{ data_url: item.image }])
        sethadShop(true)
      }
    })
  }, [shopList])

  useEffect(() => {

    console.log('shopList', shopList)
    CallFunc()
    // document.querySelector("#post-search button").addEventListener("click" , function (){
    //   const searchInput = document.querySelector("#post-search input").value
    //   // console.log(searchInput)
    //   setShopList([])
    //   CallFunc(searchInput)
      
    // })
  }, [])
  const onChange = (imageList, addUpdateIndex) => {
    // data for submit
    console.log(imageList, addUpdateIndex);
    setImages(imageList);
  };

  console.log('hadShop', hadShop)
  const StarCount = (count) => {
    let obj = [
      <ImStarEmpty />,
      <ImStarEmpty />,
      <ImStarEmpty />,
      <ImStarEmpty />,
      <ImStarEmpty />,
    ]
    for (let i = 0; i < count; i++) {
      obj[i] = (<ImStarFull />);
    }
    return obj
  }
  const goTo = (partnerID, shopID, ownerName) => {
    navigate(`/app/shop/${partnerID}/${shopID}`, { state: { ownerName, myShop: editID !== null && shopID === editID ? true : false } });
  }
  const CreateUpdateShop = (value) => {
    setIsCreate(value);
    setShowModal(true)
  }
  const Submit = async () => {
    const obj = {
      name: shopName,
      image: images[0]?.data_url?.split(',')[1]
    }
    console.log("body" , isCreate)
    const res = isCreate ? await dispatch(createShop(obj)).then(async () => {
      setShopList([])
      await CallFunc()
      setShowModal(false)
    }) : await dispatch(updateShop({ shopID: editID, ...obj })).then(async () => {
      setShopList([])
      await CallFunc()
      setShowModal(false)
    });
  }
  const DeleteShop = async () => {
    await dispatch(deleteShop({ shopID: editID })).then(async () => {
      await CallFunc()
      setShowModal(false)
      sethadShop(false)
      setShopName("")
      setImages([])
    })
  }
  return (
    <StyledShop>
      <div className="container-fluid">
        <div className="row">
          <div className="col-md-8 px-0">
            <div className="shop">
              <div className="d-flex justify-content-between align-items-center">
                <TextCom color={'#D4AF37'} size={24}>Shop</TextCom>
                <TextCom color={'#D4AF37'}></TextCom>
                {/* <div className="d-flex justify-content-center align-items-center">
                  <textarea placeholder="Search in Shop" className="text-area"></textarea>
                  <AiOutlineSearch fill="#D4AF37" size={30} />
                </div> */}
              </div>

              <div className="mt-4 d-flex justify-content-end align-items-center">
                {/* <TextCom color={'#D4AF37'}>Your remaining post count : 2</TextCom> */}
                <div className="d-flex align-items-center gap-3">
                  {/* <div className="bg-color cursor-pointer" onClick={() => navigate('/app/upgrade-member-plan', { state: { from: 'shop' } })}>
                    <FaArrowUp size={24} />
                  </div> */}
                  <div className="d-flex justify-content-center align-items-center gap-2 bg-color cursor-pointer" onClick={() => {
                    hadShop ? navigate('/app/upgrade-member-plan', { state: { from: 'shop' } }) : CreateUpdateShop(true)}}>
                      <TbHomePlus size={24} />
                      <TextCom >Rent</TextCom>
                  </div>
                  {
                    !hadShop ?
                      // <div className="d-flex justify-content-center align-items-center gap-2 bg-color cursor-pointer" onClick={() => CreateUpdateShop(true)}>
                      //   <TbHomePlus size={24} />
                      //   <TextCom >Rent</TextCom>
                      // </div>
                      <></>
                      :
                      // {
                        shopList && shopList.length > 0 ? shopList?.map((item, key) => {
                          if(item.partner_id.id === userData.partner_id){
                            return (
                              <div onClick={() => goTo(item.partner_id.id, item.id, item.name)} className="d-flex justify-content-center align-items-center gap-2 bg-color cursor-pointer">
                                <TbHome size={24} />
                                <TextCom >My Shop</TextCom>
                              </div>
                            )
                          }
                          
                          })
                          :
                          <></>
                      // }
                  }
                </div>
              </div>
              {
                shopList && shopList.length > 0 ? shopList?.map((item, key) => {

                  return (
                    <div key={key} className="position-relative ">
                      {
                        item.partner_id.id === userData.partner_id &&
                        <div className="position-absolute top-1 z-index-2 w-100 d-flex justify-content-end align-items-end gap-3" >
                          <HiPencil size={24} onClick={() => CreateUpdateShop(false)} className="cursor-pointer" />
                          
                        </div>
                      }
                      <div onClick={() => goTo(item.partner_id.id, item.id, item.name)} className="cursor-pointer">
                        <div className="list-of-shops mt-3">
                          <div className="one-of-shop d-flex justify-content-between align-items-center">
                            <div className="d-flex justify-content-start align-items-center gap-3">
                              <img src={item.image} alt="" width={50} height={50} style={{ borderRadius: '50%', border: '1px solid gray' }} />
                              <div>
                                <TextCom className='fw-bold' size={20}>{item.name}</TextCom>
                                <TextCom>Owner: {item.partner_id.name}</TextCom>
                                <TextCom>Total Post: {item.total_post}</TextCom>
                              </div>
                            </div>
                            <div>
                              <TextCom align={'center'} className='fw-bold'>{item.rate_count}</TextCom>
                              {StarCount(item.rate_count)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })
                :
                <TextCom color={'#D4AF37'} size={24}>No Posts Found!!</TextCom>
              }
            </div>
          </div>
          <div className={`col-md-4 pr-0`}>
            <RightSideChatActivity />
          </div>
        </div>
      </div>
      <PureModal
        replace={true}
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          return true;
        }}
      >
        <div className="modalForm">
          <div className="d-flex justify-content-between align-items-center headerOfmodal">
            <TextCom className={'fw-bold'} color={'#D4AF37'} size={22}>Fill require field to proceed</TextCom>
            <div className="cursor-pointer">
              <RxCross2 size={20} onClick={() => setShowModal(false)} className="" style={{stroke:'#D4AF37', strokeWidth:'3px'}} />
            </div>

          </div>
          <div className="px-4 py-4">

            <div className="flex-input d-flex justify-content-between align-items-center mb-3">
              <TextCom  color={'#D4AF37'}>Shop Name :</TextCom>
              <div className="input-style">
                <input
                  type="text"
                  id="shopname"
                  name="shopname"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                />
              </div>
            </div>
            <div className="flex-input d-flex justify-content-between mb-5 mt-3">
              <TextCom  color={'#D4AF37'}>Shop Image : </TextCom>
              <ImageUploading
                value={images}
                onChange={onChange}
                maxNumber={2}
                dataURLKey="data_url"
              >
                {({
                  onImageUpload,
                  isDragging,
                  dragProps,
                }) => (
                  <div className="upload__image-wrapper">
                    <ButtonCom
                      style={isDragging ? { color: 'red' } : undefined}
                      onClick={onImageUpload}
                      {...dragProps}
                      borderColor='black'

                    >
                      Choose Image
                    </ButtonCom>
                  </div>
                )}
              </ImageUploading>
            </div>
            <ImageUploading
              multiple
              value={images}
              onChange={onChange}
              maxNumber={1}
              dataURLKey="data_url"
            >
              {({
                imageList,
                onImageUpdate,
                onImageRemove,
              }) => (
                <div className="container">
                  <div className="row">
                    {
                      imageList.map((image, index) => (
                        <section className='col-md-2 mb-3 img-style' key={index}>
                          <div key={index} className="image-item">
                            <img src={image['data_url']} alt="" width={40} height={40} className="img-fluid" />
                            <div className="image-item__btn-wrapper">
                              <ButtonCom icon={<MdCancel />} bgColor='transparent' className='cross-button' onClick={() => onImageRemove(index)} />
                              {/* <button onClick={() => onImageUpdate(index)}>Update</button>
                          <button onClick={() => onImageRemove(index)}>Remove</button> */}
                            </div>
                          </div>
                        </section>
                      ))
                    }

                  </div>
                </div>
                // {/* </div> */}
              )}
            </ImageUploading>

            <div className="d-flex justify-content-center align-items-center gap-3">
              <ButtonCom borderColor='black' disabled={shopName.length > 0 && images.length > 0 ? false : true} className='px-4' onClick={() => Submit()}>Submit</ButtonCom>
              <ButtonCom borderColor='black' className='px-4' onClick={() => setShowModal(false)}>Reset</ButtonCom>
            </div>
          </div>
        </div>
      </PureModal>
    </StyledShop>
  )
}
export { Shop }