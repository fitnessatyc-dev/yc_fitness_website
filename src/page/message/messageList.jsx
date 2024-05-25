// export {}
import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router-dom"
import PureModal from 'react-pure-modal';

import { TextCom } from "../../component"
import { StyledMessageList, StyledOneToOneChat } from "../../theme"
import { useDispatch, useSelector } from "react-redux";
import WebSocketManager from "../../component/SocketController";
import { callAllChannel, callGroupChatID } from "../../store/chat/chatSlice";
import { HiMiniUserGroup } from 'react-icons/hi2'
import { FaUserPlus } from "react-icons/fa6";

const MessageList = () => {
    const params = useParams()
    const dispatch = useDispatch()
    const [groupList,setGroupList] = useState([])
    const [modal,setModal] = useState(false)
    const [groupName,setGroupName] = useState("")

    const allChatList = async ()=>{
        const res = await dispatch(callAllChannel())
        const obj = [...res.payload.channels]
        setGroupList(obj.reverse())
      }

    useEffect(()=>{
        allChatList()
      },[])

      const submitForm = async ()=>{
        const obj = {
            "model": "mail.channel",
            "method": "channel_create",
            "args": [`${groupName}`],
            "path":"mail.channel/channel_create",
            "kwargs":{
                "group_id":2,
                "member_plan_id": "",
                "proficient_level": "",
                "gender": "",
                "main_goal_body_type": ""
            }
        }

        const res = await dispatch(callGroupChatID(obj))
       await allChatList()
        setModal(false)
        setGroupName("")
      }

    return (
        <StyledMessageList>
            <div className="create-group cursor-pointer" onClick={()=>setModal(true)}>
            <FaUserPlus />
            <TextCom>Create Group</TextCom>
            </div>
            <div className="group">
            {
              groupList.map((item,idx)=>(
            <Link to={`/message/${item.id}`}  className="groupItem mx-3 mb-3 cursor-pointer" key={idx}>
              <div className="group-circle">
                <HiMiniUserGroup size={30} fill="black" />
              </div>
              <div className="d-flex justify-content-start align-items-start flex-column gap-1">
                <TextCom color={'#D4AF37'} size={'18'}>{item.name}</TextCom>
                {/* <TextCom color={'#D4AF37'}>Hi all</TextCom> */}
              </div>
            </Link>
              ))
            }
            </div>



            <PureModal
        replace={true}
        isOpen={modal}
        scrollable={true}
        onClose={() => {
          setModal(false);
          return true;
        }}
      >
        <div className="modalForm">
         
          <div className="mt-5">
            <textarea placeholder="Name a Group" className="text-area" value={groupName} onChange={(e)=>setGroupName(e.target.value)} />
          </div>
          
          <div className="mt-3 CheckBgColor d-flex justify-content-center align-items-center cursor-pointer" onClick={()=>submitForm()}>
            <TextCom size={20}> Create Group</TextCom>
          </div>
        </div>

      </PureModal>
        </StyledMessageList>
    )
}

export { MessageList }