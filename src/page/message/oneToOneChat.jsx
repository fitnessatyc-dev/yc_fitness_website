import { useCallback, useEffect, useRef, useState } from "react"
import { useParams } from "react-router-dom"
import PureModal from 'react-pure-modal';
import { ButtonCom, DoubleTicks, TextCom } from "../../component"
import { StyledOneToOneChat } from "../../theme"
import { IoIosSend } from "react-icons/io";
import ProfileImg from '../../../assets/profileimg.svg'
import { useDispatch, useSelector } from "react-redux";
import { callGroupChatID, callSpecificMessage, getDeleteForEveryone, getDeleteForMe, getUpdateMessage, pushMessage, sendHideMessage } from "../../store/chat/chatSlice";
import WebSocketManager from "../../component/SocketController";
import { GetOtherUser } from "../../store";
import { FaPlus } from "react-icons/fa6";
import { debounce } from "../../utils";
import { BsThreeDots } from "react-icons/bs";

const receivedMessage = "w-100 mb-2 d-flex align-items-center gap-2"
const sentMessage = "w-100 mb-2 d-flex align-items-center flex-row-reverse gap-2  hover-text"

const OneToOneChat = () => {
    const params = useParams()
    const { user, pwd } = useSelector((state) => state.auth.userLogin_data)
    const currentUserID = useSelector((state) => state.auth.userLogin_data.data.user.id)
    const currentImg = useSelector((state) => state.auth.user_data.image_1920)
    const dispatch = useDispatch()
    const [otherUserData, setOtherUserData] = useState(null)
    const [modal, setModal] = useState(false)
    const messagesEndRef = useRef(null);
    const [message, setMessage] = useState([])
    const [uniqueMsg,setUniqueMsg] = useState([])
    const [typeMsg, setTypeMsg] = useState("")
    const [focusMsg, setFocusMsg] = useState({})
    const [searchUserName, setSearchUserName] = useState("")
    const [userNameResult, setUserNameResult] = useState([])
    const [multiDelete, setMultiDelete] = useState({
        show: false,
        data: []
    })
    const [aldySeenId, setAldySeenID] = useState()
    const [updateMsg, setUpdateMsg] = useState()
    const webSocketManager = WebSocketManager();
    const [receiveMsg, setReceivedMsg] = useState()

    useEffect(()=>{
        const uniqueRes = [...new Map(message.map(item => [item.id, item])).values()];
        setUniqueMsg(uniqueRes)
    },[message])
    const getOtherUserImg = async () => {
        if (message.length > 0 && otherUserData === null) {
            for (let i = 0; i < message.length; i++) {
                if (message[i]?.author?.user_id !== currentUserID) {
                    const otherID = message[i]?.author?.user_id;
                    const res = await dispatch(GetOtherUser(otherID));
                    setOtherUserData(res.payload)
                    break; // Exit loop early
                }
            }
        }
    }
    const scrollToBottom = () => {
        messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    };

    const CallApi = async () => {
        const obj = {
            "channel_id": params.id,
            "offset": 0,
            "limit": 30
        }
        const res = await dispatch(callSpecificMessage(obj))
        const result = res.payload.slice().reverse()
        await setMessage(result)

    }

    useEffect(() => {
        getOtherUserImg()
        scrollToBottom();

        
    }, [message,uniqueMsg])


    const searchNameResult = debounce(async () => {
        if (searchUserName.length === 0) return setUserNameResult([])
        const obj = {
            "model": "res.partner",
            "method": "im_search",
            "args": [`${searchUserName}`, 10],
            "path": "res.partner/im_search",
            "kwargs": {
            }
        }
        const res = await dispatch(callGroupChatID(obj))
        setUserNameResult(res.payload)
    }, 1000)
    useEffect(() => {
        searchNameResult()
    }, [searchUserName])

    useEffect(() => {
        CallApi()
        webSocketManager.connect(user, pwd)
        webSocketManager.addMessageHandler(async (data) => {
            const incomingData =await JSON.parse(data)
            console.log('incoming data', incomingData)
            if(incomingData[0].message.type === 'mail.message/seen'){
                setAldySeenID(incomingData[0].message.payload.message_id[0])
            }  
            if(incomingData[0].message.type === 'mail.message/hide'){
                setMessage( message.filter((item)=>item.id!== incomingData[0].message.payload.message_id[0]))
                return
            }
            const income_message = incomingData[1] ? incomingData[1]['message']['payload']['message'] : incomingData[0]['message']['payload']['message']
            if (income_message === undefined) return
            if (message.some((item) => item.id === income_message.id)) return
            console.log('in', income_message)

            await setMessage((prev) => [...prev, income_message])
        })
    }, [])

    const submitMsg = async () => {
        const obj = {
            "thread_id": Number(params.id),
            "thread_model": "mail.channel",
            "post_data": {
                "body": typeMsg,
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
    }



    const InviteMember = async (id) => {
        const obj = {
            "model": "mail.channel",
            "method": "add_members",
            "args": [
                [Number(params.id)]
            ],
            "path": "mail.channel/add_members",
            "kwargs": {
                "partner_ids": [id]
            }
        }
        const res = await dispatch(callGroupChatID(obj))
        setModal(false)
    }

    const deleteOnlyme = async () => {
        const obj = {
            "message_id": focusMsg.id,
            "body": "",
            "attachment_ids": []
        }

        const res = await dispatch(getDeleteForMe(obj))
        setFocusMsg()
        setMessage((prev) => prev.filter((item) => item.id !== focusMsg.id))
    }

    const deleteForEveryone = async () => {

        const obj = {
            "message_id": focusMsg.id,
            "body": "",
            "attachment_ids": []
        }
        const res = await dispatch(getDeleteForEveryone(obj))
        setFocusMsg()
        setMessage((prev) => prev.filter((item) => item.id !== focusMsg.id))
    }

    const updateMessage = async () => {
        const obj = {
            "message_id": focusMsg.id,
            "body": updateMsg.text,
            "attachment_ids": []
        }
        const res = await dispatch(getUpdateMessage(obj))
        setUpdateMsg()
        setFocusMsg()
        setMessage((prev) => prev.map((item) => item.id === focusMsg.id ? { ...item, body: updateMsg.text } : item))
    }

    const handleKeyPress = async (event) => {
        if (event.key === 'Enter') {
            if (updateMsg?.show === true) return await updateMessage()
            await submitMsg();
        }
    };

    const multiDeleteForEveryOne = async () => {

        const obj = {
            "message_id": multiDelete.data,
            "body": "",
            "attachment_ids": []
        }
        const res = await dispatch(getDeleteForEveryone(obj))
        setFocusMsg()
        setMessage((prev) => prev.filter((item) => !multiDelete.data.includes(item.id)))
        setMultiDelete({show: false,data: []})
    }
    const chooseMultiText = (id, check) => {
        if (check) {
            setMultiDelete({ ...multiDelete, data: [...(multiDelete.data || []), id] })
        } else {
            setMultiDelete({ ...multiDelete, data: [...multiDelete.data.filter((item) => item !== id)] })
        }
    }
    const requestHideMessage = async ()=>{
        const obj = {
            body: "",
            attachment_ids: [],
            message_id: receiveMsg.id
        }
        const res = await dispatch(sendHideMessage(obj))
    }
    const copyToClipboardFallback = (text) => {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        try {
          document.execCommand('copy');
        } catch (err) {
            alert('error')

        }
        document.body.removeChild(textArea);
      };
      
      const copyToClipboard = async (text) => {
        if (!navigator.clipboard) {
          copyToClipboardFallback(text);
          setFocusMsg({ show: false })
          setReceivedMsg({
            show: false
        })
          return;
        }
      
        try {
          await navigator.clipboard.writeText(text);
          setFocusMsg({ show: false })
          setReceivedMsg({
            show: false
        })
        } catch (err) {
            alert('error')
        }
        
      };
      

    return (
        <StyledOneToOneChat>
            <div className="chat-info">
                <div className="d-flex justify-content-start align-items-center gap-3">
                    {
                        otherUserData?.image_1920 &&
                        <img src={otherUserData?.image_1920} width='30px' height='30px' style={{ borderRadius: '50px' }} alt="" srcset="" />
                    }
                    <TextCom color='#D4AF37'>{message[0]?.record_name}</TextCom>
                </div>
                <FaPlus color="#D4AF37" onClick={() => setModal(true)} />
            </div>
            <div className={`message-block ${uniqueMsg.length === 0 && `d-flex justify-content-center align-items-center`}`}>
                {
                    uniqueMsg.length > 0 ?
                    uniqueMsg.map((msg,i) => {
                            if (!msg?.body?.includes('</a>') && msg?.body?.length>0) {
                                return (
                                    <div className={`${currentUserID === msg?.author?.user_id ? sentMessage : receivedMessage} cursor-pointer`}>
                                        <img src={currentUserID === msg?.author?.user_id ? currentImg : otherUserData?.image_1920} width='40px' height='40px' alt="" srcset="" style={{ borderRadius: '50px' }} />
                                        {
                                            multiDelete.show &&
                                            <input type="checkbox" onClick={(e) => chooseMultiText(msg.id, e.target.checked)} />
                                        }
                                        <div className="receive-msg" onClick={() => [currentUserID === msg?.author?.user_id ? setFocusMsg({ ...msg, show: true }) : setReceivedMsg({...msg,show:true})]}>
                                            <TextCom>{msg?.body.replace(/<\/?p>/g, '')} </TextCom>
                                        </div>
                                        {
                                            uniqueMsg?.length === i+1 && aldySeenId?.toString() === msg.id.toString() &&
                                        <DoubleTicks/>
                                        }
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
                {
                    multiDelete.show ?
                        <div className="d-flex justify-content-center w-100 align-items-center gap-4">
                            <ButtonCom onClick={() => setMultiDelete({ show: false, data: [] })}>Cancel</ButtonCom>
                            <ButtonCom onClick={() => multiDeleteForEveryOne()}>Delete Selected Message</ButtonCom>
                        </div>
                        :
                        <>
                            <div className="input-style">
                                <input type="text" placeholder="Aa" value={typeMsg} onKeyDown={(e) => handleKeyPress(e)} onChange={(e) => setTypeMsg(e.target.value)} />
                            </div>
                            <IoIosSend fill="#D4AF37" size={30} onClick={() => submitMsg()} />
                        </>
                }
            </div>

            <PureModal
                replace={true}
                isOpen={receiveMsg?.show}
                scrollable={true}
                onClose={() => {
                    setReceivedMsg({
                        show: false
                    });
                    return true;
                }}
            >
                <div className="modalForm">
                <div className="d-flex flex-column gap-4">
                <ButtonCom onClick={()=>[copyToClipboard(receiveMsg?.body.replace(/<\/?p>/g, ''))]}>Copy</ButtonCom>
                <ButtonCom onClick={() => requestHideMessage()}>Hide</ButtonCom>
                    </div>
                    </div>

            </PureModal>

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
                        <textarea placeholder="Name a Group" className="text-area" value={searchUserName} onChange={(e) => setSearchUserName(e.target.value)} />
                    </div>
                    {
                        userNameResult.map((item, index) => (
                            <div key={index} className="d-flex align-items-center gap-2">
                                {/* <img src={item?.image_1920} width='30px' height='30px' style={{borderRadius:'50px'}} alt="" /> */}
                                <TextCom color='#D4AF37'>{item?.name}</TextCom>
                                <ButtonCom onClick={() => InviteMember(item.id)}>Invite</ButtonCom>
                            </div>
                        ))
                    }
                </div>

            </PureModal>
            <PureModal
                replace={true}
                isOpen={focusMsg?.show || false}
                scrollable={true}
                onClose={() => {
                    setFocusMsg({ show: false })
                    return true;
                }}
            >
                <div className="modalForm">
                    {/* <TextCom color='#D4AF37'>Focus Message</TextCom> */}
                    {
                        updateMsg?.show === true ?
                            <>
                                <textarea className="text-area" value={updateMsg.text} onKeyDown={(e) => handleKeyPress(e)} onChange={(e) => setUpdateMsg({ ...updateMsg, text: e.target.value })} />

                            </> :
                            <div className="d-flex flex-column gap-4">
                                <ButtonCom onClick={()=>[copyToClipboard(focusMsg?.body.replace(/<\/?p>/g, ''))]}>Copy</ButtonCom>
                                <ButtonCom onClick={() => setUpdateMsg({ show: true, text: focusMsg.body.replace(/<\/?p>/g, '') })}>Edit</ButtonCom>
                                <ButtonCom onClick={() => deleteOnlyme()}>Delete For Me</ButtonCom>
                                <ButtonCom onClick={() => deleteForEveryone()}>Delete For Everyone</ButtonCom>
                                <ButtonCom onClick={() => [setMultiDelete({ show: true }), setFocusMsg({ ...focusMsg, show: false })]}>Selete Multi Delete</ButtonCom>
                            </div>
                    }
                </div>

            </PureModal>

        </StyledOneToOneChat>
    )
}

export { OneToOneChat }