import { useCallback, useEffect, useRef, useState } from "react"
import { useParams } from "react-router-dom"
import PureModal from 'react-pure-modal';
import { ButtonCom, TextCom } from "../../component"
import { StyledOneToOneChat } from "../../theme"
import { IoIosSend } from "react-icons/io";
import ProfileImg from '../../../assets/profileimg.svg'
import { useDispatch, useSelector } from "react-redux";
import { callGroupChatID, callSpecificMessage, pushMessage } from "../../store/chat/chatSlice";
import WebSocketManager from "../../component/SocketController";
import { GetOtherUser } from "../../store";
import { FaPlus } from "react-icons/fa6";
import { debounce } from "../../utils";

const receivedMessage = "w-100 mb-2 d-flex align-items-center gap-2"
const sentMessage = "w-100 mb-2 d-flex align-items-center flex-row-reverse gap-2"

const OneToOneChat = () => {
    const params = useParams()
    const {user,pwd} = useSelector((state)=> state.auth.userLogin_data)
    const currentUserID = useSelector((state)=> state.auth.userLogin_data.data.user.id)
    const currentImg = useSelector((state)=> state.auth.user_data.image_1920)
    const dispatch = useDispatch()
    const [otherUserData,setOtherUserData] = useState(null)
    const [modal,setModal] = useState(false)
    const messagesEndRef = useRef(null);
    const [message,setMessage] = useState([])
    const [typeMsg,setTypeMsg] = useState("")
    const [searchUserName,setSearchUserName] = useState("")
    const [userNameResult,setUserNameResult] = useState([])
    const webSocketManager = WebSocketManager();

  const getOtherUserImg = async()=>{
    if(message.length > 0 && otherUserData === null){
        for (let i = 0; i < message.length; i++) {
            // console.log('hello')
            if (message[i]?.author?.user_id !== currentUserID) {
                const otherID =message[i]?.author?.user_id;
                const res  = await dispatch(GetOtherUser(otherID));
                console.log('otherUserID',res)
                setOtherUserData(res.payload)
              break; // Exit loop early
            }
          }
    }
  }
  const scrollToBottom = () => {
    messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
  };

    const CallApi = async ()=>{
        const obj = {
            "channel_id":params.id,
            "offset": 0,
            "limit": 30
        }
        const res = await dispatch(callSpecificMessage(obj))
        const result = res.payload.slice().reverse()
await setMessage(result)

// console.log(res.payload,'re')
    }

    useEffect(()=>{
        getOtherUserImg()
        scrollToBottom();
    },[message])


    const searchNameResult = debounce(async()=>{
        console.log(searchUserName ,'asdfsad')
        if(searchUserName.length === 0) return setUserNameResult([])
        const obj = {
            "model": "res.partner",
        "method": "im_search",
        "args": [`${searchUserName}`,10],
        "path":"res.partner/im_search",
        "kwargs":{
        }
        }
        const res = await dispatch(callGroupChatID(obj))
        // console.log('searchName',res)
        setUserNameResult(res.payload)
    },1000)
    useEffect(()=>{
        searchNameResult()
    },[searchUserName])

    // console.log('message',message)
    useEffect(() => {
        CallApi()
        webSocketManager.connect(user,pwd)
        webSocketManager.addMessageHandler(async(data)=>{
            const incomingData = JSON.parse(data)
            console.log('incoming data', incomingData)
            const income_message = incomingData[1] ? incomingData[1]['message']['payload']['message'] : incomingData[0]['message']['payload']['message']
          if(income_message === undefined) return
          console.log('message.some((item)=>item.id === income_message.id)',message.some((item)=>item.id === income_message.id))
          if(message.some((item)=>item.id === income_message.id)) return
          console.log('in',income_message)
        await setMessage((prev)=>[...prev, income_message])
        })
    }, [])

    const submitMsg = async () => {
        const obj = {
            "thread_id": Number(params.id),
            "thread_model": "mail.channel",
            "post_data": {
              "body":typeMsg,
              "attachment_ids": [],
              "attachment_tokens": [],
              "canned_response_ids": [],
              "message_type": "comment",
              "partner_ids": [],
              "subtype_xmlid": "mail.mt_comment",
              "partner_emails": []
            }
        }
        const res = await dispatch(pushMessage(obj))
        setTypeMsg("")
        
        console.log(res)
    }
    
    const handleKeyPress = async (event) => {
        if (event.key === 'Enter') {
           await submitMsg();
        }
      };

   const InviteMember =async (id)=>{
    const obj = {
        "model": "mail.channel",
        "method": "add_members",
        "args": [
            [Number(params.id)]
        ],
        "path":"mail.channel/add_members",
        "kwargs":{
            "partner_ids":[id]
        }
    }
    const res = await dispatch(callGroupChatID(obj))
    setModal(false)
   }
    
    return (
        <StyledOneToOneChat>
            <div className="chat-info">
                <div className="d-flex justify-content-start align-items-center gap-3">
                {
                    otherUserData?.image_1920 &&
                <img src={otherUserData?.image_1920} width='30px' height='30px' style={{borderRadius:'50px'}} alt="" srcset="" />
                }
                <TextCom color='#D4AF37'>{message[0]?.record_name}</TextCom>
                </div>
                <FaPlus color="#D4AF37" onClick={()=>setModal(true)}/>
            </div>
            <div className={`message-block ${message.length === 0 && `d-flex justify-content-center align-items-center`}`}>
                {
                   message.length > 0 ? 
                   message.map((msg)=>{
                    if(!msg?.body.includes('</a>')){
                        return(
                    <div className={`${currentUserID === msg?.author?.user_id ? sentMessage : receivedMessage}`} key={msg.id}>
                    <img src={currentUserID === msg?.author?.user_id ? currentImg : otherUserData?.image_1920} width='40px' height='40px' alt="" srcset="" style={{borderRadius:'50px'}}/>
                    <div className="receive-msg">
                        <TextCom>{msg?.body.replace(/<\/?p>/g, '')} </TextCom>
                    </div>
                </div>
                        )
                    }
})
                    :
                    <TextCom color="#D4AF37" > No Message Here(Please send message first)</ TextCom>
                }
            <div ref={messagesEndRef} />
            </div>
            <div className="message-func d-flex align-items-center">
                <div className="input-style">
                <input type="text" placeholder="Aa" value={typeMsg} onKeyDown={(e)=>handleKeyPress(e)} onChange={(e)=>setTypeMsg(e.target.value)}/>
                </div>
                <IoIosSend fill="#D4AF37" size={30} onClick={()=> submitMsg()}/>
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
         <TextCom color='#D4AF37'>Search Name To Add This Group</TextCom>
          <div className="mt-5">
            <textarea placeholder="Name a Group" className="text-area" value={searchUserName} onChange={(e)=>setSearchUserName(e.target.value)} />
          </div>
          {
            userNameResult.map((item, index)=>(
                <div key={index} className="d-flex align-items-center gap-2">
                    {/* <img src={item?.image_1920} width='30px' height='30px' style={{borderRadius:'50px'}} alt="" /> */}
                    <TextCom color='#D4AF37'>{item?.name}</TextCom>
                    <ButtonCom onClick={()=>InviteMember(item.id)}>Invite</ButtonCom>
                </div>
            ))
          }
        </div>

      </PureModal>
        </StyledOneToOneChat>
    )
}

export { OneToOneChat }