import { useCallback, useEffect, useRef, useState } from "react"
import { Link, useLocation, useNavigate, useParams } from "react-router-dom"
import PureModal from 'react-pure-modal';
import { ButtonCom, DoubleTicks, TextCom } from "../../component"
import { StyledOneToOneChat } from "../../theme"
import { IoIosHeart, IoIosHeartEmpty, IoIosSend } from "react-icons/io";
import { FaImage } from "react-icons/fa6";
import { RxCross2, RxCrossCircled } from "react-icons/rx";
import ProfileImg from '../../../assets/profileimg.svg'
import { useDispatch, useSelector } from "react-redux";
import { acceptChatRequest, callAllChannel, callChatMembers, callGroupChatID, callSpecificMessage, createReact, fetchMediasFiles, fetchMsgImage, getDeleteForEveryone, getDeleteForMe, getReactedUsers, getReactionList, getUpdateMessage, leaveMember, ownerTransfer, pushMessage, rejectChatRequest, removeReact, seenMessage, sendHideMessage, startTyping, stopTyping, uploadImage } from "../../store/chat/chatSlice";
import WebSocketManager from "../../component/SocketController";
import {  GetOtherUser, getReactionIcons, GetUser, userBlockUnblock } from "../../store";
import { FaPlus } from "react-icons/fa6";
import { debounce } from "../../utils";
import { BsThreeDots } from "react-icons/bs";
import { HiMiniUserGroup } from "react-icons/hi2";
import axios from "axios";
import Swal from "sweetalert2";
import { MdCancel } from "react-icons/md";
import { Mention, MentionsInput } from 'react-mentions';
import reactStringReplace from 'react-string-replace';

const receivedMessage = "w-100 mb-2 d-flex align-items-center gap-2"
const sentMessage = "w-100 mb-2 d-flex align-items-center flex-row-reverse gap-2  hover-text"

const FullscreenImage = ({ src, alt }) => {
    const [isFullScreen, setIsFullScreen] = useState(false);
  
    const handleImageClick = (e) => {
        e.stopPropagation()
      setIsFullScreen(!isFullScreen);
    };
  
    const handleClose = (e) => {
        e.stopPropagation()
      setIsFullScreen(false);
    };
  
    return (
      <div>
        <img
          src={src}
          alt={alt}
          onClick={(e) => handleImageClick(e)}
          className={`image m-3 border border-white ${isFullScreen ? "full-screen" : ""}`}
          style={{ cursor: "pointer" }}
        />
        {isFullScreen && (
          <div className="overlay" onClick={(e) => handleClose(e)}>
            <div className="full-screen-container" onClick={(e) => e.stopPropagation()}>
              <img src={src} alt={alt} className="full-screen-image" />
              <button className="close-btn" onClick={(e) => handleClose(e)}>X</button>
            </div>
          </div>
        )}
      </div>
    );
  };

const formatMessageWithMentions = (body, mention_ids) => {
    let formatted = body.replace(/<\/?p>/g, ''); // strip <p> tags

    mention_ids.forEach(mention => {
        const mentionText = `@${mention.partner_name}`;
        formatted = reactStringReplace(formatted, mentionText, (match, i) => (
        <Link
            key={`${mention.user_id}-${i}`}
            to={`/profile/${mention.user_id}/${mention.partner_id}`}
            className="mention"
            data-partner-id={mention.partner_id}
        >
            {match}
        </Link>
        ));
});

return formatted;
};

const OneToOneChat = () => {
    const params = useParams()
    const navigate = useNavigate()
    const { user, pwd } = useSelector((state) => state.auth.userLogin_data)
    const currentUserID = useSelector((state) => state.auth.userLogin_data.data.user.id)
    const currentPartnerID = useSelector((state) => state.auth.userLogin_data.data.partner_id.id)
    const currentImg = useSelector((state) => state.auth.user_data.image_1920)
    const dispatch = useDispatch()
    const [otherUserData, setOtherUserData] = useState(null)
    const [modal, setModal] = useState(false)
    const [participantsModal, setParticipantsModal] = useState(false)
    const [leaveModal, setLeaveModal] = useState(false)
    const [adminLeaveModal, setAdminLeaveModal] = useState(false)
    const [ownerTransferModal, setOwnerTransferModal] = useState(false)
    const [ownerTransferID,setOwnerTransferID] = useState("")
    const [kickModal, setKickModal] = useState(false)
    const [seenModal, setSeenModal] = useState(false)
    const [kickMemberID, setKickMemberID] = useState("")
    const messagesEndRef = useRef(null);
    const [message, setMessage] = useState([])
    const [uniqueMsg,setUniqueMsg] = useState([])
    const [typeMsg, setTypeMsg] = useState("")
    const [typeMsgPlain, setTypeMsgPlain] = useState("")
    const [focusMsg, setFocusMsg] = useState({})
    const [searchUserName, setSearchUserName] = useState("")
    const [userNameResult, setUserNameResult] = useState([])
    const [multiDelete, setMultiDelete] = useState({
        show: false,
        data: []
    })
    const [aldySeenId, setAldySeenID] = useState()
    const [aldySeenUsers, setAldySeenUsers] = useState()
    const [updateMsg, setUpdateMsg] = useState()
    const webSocketManager = WebSocketManager();
    const [receiveMsg, setReceivedMsg] = useState()
    const [chatDetails, setChatDetails] = useState(null)
    const [chatMembers, setChatMembers] = useState(null)
    const [isOwner, setIsOwner] = useState(false)

    const [selectedFiles, setSelectedFiles] = useState([]);
    const [previews, setPreviews] = useState([]);
    const [typingNames, setTypingNames] = useState([])
    const [newMessage, setNewMessage] = useState("")

    const [isMediasFilesOpen, setIsMediasFilesOpen] = useState(false)

    const [mediaType,setMediaType] = useState("media")

    const [mediaFiles, setMediaFiles] = useState([])

    const [disableKeyboard, setDisableKeyboard] = useState(false)
    const [isRequestedChat, setIsRequestedChat] = useState(false)

    const [blockedUsers, setBlockedUsers] = useState("")

    const [blockedUsersShow, setBlockedUsersShow] = useState(true)

    const [visibleIndex, setVisibleIndex] = useState(null);

    const [reactionIcons, setReactionIcons] = useState([])

    const [loading, setLoading] = useState(false)
    const isFetching = useRef(false);
    const [offset,setOffset] = useState(0)
    const limit = 10;

    const [replyMsg, setReplyMsg] = useState("")

    const toggleIcons = (index) => {
        // Toggle visibility: close if already open
        setVisibleIndex((prevIndex) => (prevIndex === index ? null : index));
    };

    const [reactionListModal, setReactionListModal] = useState(false)
    const [reactionListIcons, setReactionListIcons] = useState([])
    const [activeReactionListIcon, setActiveReactionListIcon] = useState("")
    const [messageID, setMessageID] = useState("")
    const [reactedUsers, setReactedUsers] = useState("")

    const [mentionedUser, setMentionedUsers] = useState('')
    const [autoMentionedUser, setAutoMentionedUser] = useState('')
    const [chatMembersPartners, setMembersPartners] = useState([])

    const handleFileChange = (event) => {
        const files = Array.from(event.target.files);
        console.log(event.target.files[0])
        setSelectedFiles(prevFiles => {
            const newFiles = [...prevFiles, ...files];
      
            // Create previews for the new files
            const filePreviews = newFiles.map(file => ({
              file,
              preview: URL.createObjectURL(file)
            }));
      
            setPreviews(filePreviews);
      
            return newFiles;
        });
    };

    

    const handleRemoveFile = (fileToRemove) => {
        setSelectedFiles(prevFiles => {
          const newFiles = prevFiles.filter(file => file !== fileToRemove);
    
          // Update previews
          const filePreviews = newFiles.map(file => ({
            file,
            preview: URL.createObjectURL(file)
          }));
    
          setPreviews(filePreviews);
    
          return newFiles;
        });
      };

      const renderPreview = (filePreview) => {
        if (filePreview.file.type.startsWith('image/')) {
          return (
            <div key={filePreview.file.name} style={{ position: 'relative', display: 'inline-block', margin: '10px' }}>
              <img src={filePreview.preview} alt="Preview" />
              <button
                onClick={() => handleRemoveFile(filePreview.file)}
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  background: 'none',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer'
                }}
              >
                <RxCrossCircled size={25} fill="#D4AF37" color="red"/>
              </button>
            </div>
          );
        } else if (filePreview.file.type.startsWith('video/')) {
          return (
            <div key={filePreview.file.name} style={{ position: 'relative', display: 'inline-block', margin: '10px' }}>
              <video controls>
                <source src={filePreview.preview} type={filePreview.file.type} />
                Your browser does not support the video tag.
              </video>
              <button
                onClick={() => handleRemoveFile(filePreview.file)}
                style={{
                  position: 'absolute',
                  top: '2px',
                  right: '2px',
                  background: 'none',
                  color: 'white',
                  border: 'none',
                  borderRadius: '50%',
                  cursor: 'pointer'
                }}
              >
                <RxCrossCircled size={25} fill="#D4AF37" color="red"/>
              </button>
            </div>
          );
        }
        return null;
      };

    const location = useLocation()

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
            "channel_id": Number(params.id),
            "offset": 0,
            "limit": 30
        }
        const res = await dispatch(callSpecificMessage(obj))
        console.log("chat list", res)
        const result = res.payload.slice().reverse()
        console.log("pathname",location.pathname)
        
        if(res.payload[0] && location.pathname.includes("/message/")){
            if(res.payload[0].author.user_id !== currentUserID){
                const seen_obj = {
                    "message_id": [Number(res.payload[0].id)]
                }
                const seen_res = await dispatch(seenMessage(seen_obj))
                console.log("seen", seen_res)
            }
            
        }
        await setMessage(result)
    }

    

    const fetchChatDetails = async () => {
        var obj
        if(location.state && location.state === "trainer_chat"){
             obj = {
                trainer_chat : true,
                channel_id : Number(params.id)
            }
        }else if(location.state && location.state === "chat_request"){
            obj = {
                request_chat: true,
                channel_id : Number(params.id)
            }
        }
        else{
            obj = {
                
                channel_id : Number(params.id)
            }
        }
        
        const res = await dispatch(callAllChannel(obj))
        console.log("chat details",res)
        if(res.payload && res.payload.channels.length > 0 && res.payload.channels[0].channel.channel_type === "chat"){
            console.log("chat details 101", res.payload)
            setChatDetails(res.payload)
            res.payload.channels[0].channel.channelMembers[0][1].map((person, index) => {
                if(person.persona.partner.user.id !== currentUserID){
                    if(res.payload.channels[0].block_from.includes(Number(person.persona.partner ? person.persona.partner.id : 0)) || res.payload.channels[0].block_to.includes(Number(person.persona.partner ? person.persona.partner.id : 0))){
                        setDisableKeyboard(true)
                    }
                    
                }else if(person.persona.partner.user.id === currentUserID){
                    if(person.chat_action && person.chat_action === "request"){
                        // console.log("chat details 101",person.chat_action)
                        setIsRequestedChat(true)
                    }
                }
            })
            
        }else if (res.payload && res.payload.channels.length > 0 && res.payload.channels[0].channel.channel_type === "channel"){
            console.log("chat details 101", res.payload)
            let blocked = ""
            setChatDetails(res.payload)
            try {
                const obj = {
                
                    model: "mail.channel",
                    method: "load_more_members",
                    args: [
                        [Number(params.id)]
                    ],
                    path:"mail.channel/load_more_members",
                    kwargs:{
                        "known_member_ids":[]
            }
                }
                const membersRes = await dispatch(callChatMembers(obj))
                console.log("chat members",membersRes)
                if(membersRes.payload && membersRes.payload.channelMembers && membersRes.payload.channelMembers[0][1].length > 0){
                    console.log("chat members", membersRes.payload)
                    // setChatMembers(membersRes.payload.channelMembers[0][1])
                    console.log("block to", res.payload.channels[0].block_to)
                    membersRes.payload.channelMembers[0][1].map((member, index) => {
                        // console.log("chat member", member.persona.partner.id)
                        // res.payload.channels[0].channel.channelMembers[0][1].map((person, index) => {
                        //     if(person.persona.partner.user.id !== currentUserID){
                        //         if(res.payload.channels[0].block_from.includes(Number(member.persona.partner ? member.persona.partner.id : 0)) || res.payload.channels[0].block_to.includes(Number(member.persona.partner ? member.persona.partner.id : 0))){
                        //             // setDisableKeyboard(true)
                        //             console.log("blocked", member)
                        //         }
                        //     }
                        // })
                        if(res.payload.channels[0].block_to.includes(member.persona.partner.id)){
                            console.log("blocked", member)
                            blocked += member.persona.partner.name + ", "
                            
                        }
                    })

                    setBlockedUsers(blocked)
                }
            } catch (error) {
                console.log(error)
            }
            
        }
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
            // const incomingData =incomingDataRes.reverse()
            console.log('incoming data', incomingData)
            
            if(incomingData[0].message.type === 'mail.message/seen'){
                    setAldySeenID(incomingData[0].message.payload.message_id[0])
                    console.log("income check", incomingData[0].message.payload.message_id[0])
                    setAldySeenUsers(incomingData[0].message.payload.seen_ids)
                
            }  
            if(incomingData[0].message.type === 'mail.channel/typing'){
                console.log("start typing", incomingData)
                if(incomingData[0].message.payload.partner_id !== currentPartnerID){
                    
                    setTypingNames([...typingNames,incomingData[0].message.payload.name])
                }
                
            }  
            if(incomingData[0].message.type === 'mail.channel/stop_typing'){
                console.log("stop typing", incomingData)
                if(incomingData[0].message.payload.partner_id !== currentPartnerID){
                    setTypingNames(typingNames.filter(item => item !== incomingData[0].message.payload.name));
                    
                }
                
            }  
            if(incomingData[0].message.type === 'mail.message/hide'){
                setMessage( message.filter((item)=>item.id!== incomingData[0].message.payload.message_id[0]))
                return
            }
            if(incomingData[0].message.type === 'mail.channel/total_serverMessageUnreadCounter'){
                // setMessage( message.filter((item)=>item.id!== incomingData[0].message.payload.message_id[0]))
                console.log("incoming unread")
                dispatch(GetUser(currentUserID))
            }
            
            const income_message = incomingData[1] ? incomingData[1]['message']['payload']['message'] : incomingData[0]['message']['payload']['message']
            if (income_message === undefined) return
            if (message.some((item) => item.id === income_message.id)) return
            
            if(Number(income_message.res_id) === Number(params.id)){

                await setMessage((prev) => [...prev, income_message])
            }
            // CallApi()
        })
        // console.log("chat id", params)
        fetchChatDetails()
        fetchMembers()
        // console.log("location" , location)
    }, [])

    const submitMsg = async () => {
        const token = localStorage.getItem('token');
        const attachments = [];
        const uploadPromises = [];
        const readyToSend = selectedFiles.length > 0;
    
        if (readyToSend) {
            selectedFiles.forEach((file, index) => {
                const formData = new FormData();
                formData.append('ufile', file);
                formData.append('thread_id', params.id);
                formData.append('thread_model', "mail.channel");
                formData.append('is_pending', "true");
                formData.append('kwargs', '{}');
    
                // Push the upload promise to the array
                const uploadPromise = axios.post(`${window.location.origin}/mail/attachment/upload`, formData, {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        'Authorization': `Bearer ${token}`,
                        "Access-Control-Allow-Origin": '*',
                        "Access-Control-Allow-Headers": "X-Requested-With",
                        "Access-Control-Allow-Methods": "PUT,GET,POST"
                    }
                }).then((res) => {
                    if (res.status === 200 && res.data && res.data.id) {
                        console.log(res.data.id);
                        attachments.push(res.data.id);
                    }
                }).catch((error) => {
                    console.error('Error uploading file:', error);
                });
    
                uploadPromises.push(uploadPromise);
            });
    
            // Wait for all file uploads to complete
            await Promise.all(uploadPromises);
        }
    
        // Now proceed to dispatch the message
        let postData = {
            "body": typeMsgPlain,
            "attachment_ids": attachments,
            "attachment_tokens": [],
            "canned_response_ids": [],
            "message_type": "comment",
            "partner_ids": [],
            "subtype_xmlid": "mail.mt_comment",
            "partner_emails": []
        }
        if(replyMsg && replyMsg.id){
            postData = {
                ...postData,
                "parent_id":Number(replyMsg.id),
            }
        }
        

        let mention_ids

        if(mentionedUser && mentionedUser.length > 0){
            mention_ids = mentionedUser.map(item => {
                const [partner_id, user_id, partner_name] = item.id.split(',');
                return {
                    partner_id: Number(partner_id),
                    partner_name,
                    user_id: Number(user_id)
                };
            });

            postData = {
                ...postData,
                "mention_ids": mention_ids,
            }
        }

        const obj = {
            "thread_id": Number(params.id),
            "thread_model": "mail.channel",
            "post_data": postData
        };

        // console.log("mentionedUser",mentionedUser, typeMsgPlain)
    
        // Dispatch the message only after all file uploads are done
        const res = await dispatch(pushMessage(obj));
        console.log("mentionedUser",obj);
        setTypeMsg("");
        setReplyMsg("")
        setSelectedFiles([])
        setPreviews([])
    };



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

      const onParticipantsClick = () => {
         setParticipantsModal(true)
      }
      const onLeaveClick = () => {
         setLeaveModal(true)
         setParticipantsModal(false)
      }

      const onAdminLeaveClick = () => {
        setAdminLeaveModal(true)
        setParticipantsModal(false)
      }
      const onKickClick = (id) => {
         setKickModal(true)
      
        setKickMemberID(id)
        
      }

      const onOwnerTransferClick = (id) => {
        setOwnerTransferModal(true)
        setOwnerTransferID(id)
      }

      const fetchMembers = async () => {
        try {
            const obj = {
            
                model: "mail.channel",
                method: "load_more_members",
                args: [
                    [Number(params.id)]
                ],
                path:"mail.channel/load_more_members",
                kwargs:{
                    "known_member_ids":[]
        }
            }
            const res = await dispatch(callChatMembers(obj))
            console.log("chat members partners",res)
            if(res.payload && res.payload.channelMembers && res.payload.channelMembers[0][1].length > 0){
                console.log("chat members partners", res.payload)
                setChatMembers(res.payload.channelMembers[0][1])
                const partners = res.payload.channelMembers[0][1]
                .map(item => {
                    const partner = item.persona?.partner;
                    if (!partner) return null;
                    
                    return {
                    id: String(partner.id)+","+String(partner.user.id)+","+String(partner.name),
                    display: partner.name,
                    image: partner.image_1920,
                    };
                })
                .filter(Boolean); // remove nulls

                console.log("partners",partners);
                setMembersPartners(partners)
                res.payload.channelMembers[0][1].every((member, index) => {
                    
                    if(member.persona.partner.owner && member.persona.partner.user.id === currentUserID){
                    
                        setIsOwner(true)
                        return false
                    }
                    return true
                })
            }
        } catch (error) {
            console.log(error)
        }
      }

      const leaveMemberFunc = async () => {
        try {
            const obj = {
            
                model: "mail.channel",
                method: "remove_members",
                args: [
                    [Number(params.id)]
                ],
                path:"mail.channel/remove_members",
                kwargs:{
                    partner_ids :[Number(currentPartnerID)]
                }
            }
            
            const res = await dispatch(leaveMember(obj))
            console.log("chat members",res.payload)
            if(res.payload ){
                return navigate('/app') 
            }
        } catch (error) {
            console.log(error)
        }
      }
      const kickMemberFunc = async () => {
        try {
            const obj = {
            
                model: "mail.channel",
                method: "remove_members",
                args: [
                    [Number(params.id)]
                ],
                path:"mail.channel/remove_members",
                kwargs:{
                    partner_ids :[Number(kickMemberID)]
                }
            }
            console.log(obj)
            const res = await dispatch(leaveMember(obj))
            // console.log("chat members",res.payload)
            if(res.payload ){
                // return navigate('/app') 
                setKickModal(false)
                fetchMembers()
            }
        } catch (error) {
            console.log(error)
        }
      }

      const transferOwnerFunc = async () => {
        try {
            const obj = {
                "channel_id": Number(params.id), 
                "partner_id": Number(ownerTransferID) 
            }
            console.log(obj)
            const res = await dispatch(ownerTransfer(obj))
            console.log("owner transfer",res)
            if(res.payload ){
                // return navigate('/app') 
                setOwnerTransferModal(false)
                setIsOwner(false)
                fetchMembers()
            }
        } catch (error) {
            console.log(error)
        }
      }

      const fetchMessageImage = async (attachment) => {
        console.log("attachment id",attachment)
        try {
            const obj = {
                channel_id : Number(params.id),
                attachment_id : attachment.id  
            }
            
            const res = await dispatch(fetchMsgImage(obj))
            console.log("chat image",`${window.location.host}/mail/channel/${params.id}/image/${attachment.id}`)
            // const imageUrl = URL.createObjectURL(blob);
            // const imageElement = document.createElement("img");
            // imageElement.src = imageUrl;
        } catch (error) {
            console.log(error)
        }
      }

      const handleFocus = async () => {
        // setIsTyping(true);
        console.log('User started typing');
        const obj = {
            "channel_id": Number(params.id),
            "partner_id": Number(currentPartnerID),
        }
        const res = await dispatch(startTyping(obj))
        console.log("start typing res" , res)
      };
    
      const handleBlur = async () => {
        // setIsTyping(false);
        console.log('User stopped typing');
        const obj = {
            "channel_id": Number(params.id),
            "partner_id": Number(currentPartnerID),
        }
        const res = await dispatch(stopTyping(obj))
        console.log("stop typing res" , res)
      };

      const onMediasClick = async () => {
        
        setMediaFiles([])
        let file_type 
        if(mediaType === "media"){
            file_type = "image"
        }else{
            file_type = "file"
        }
        const obj = {
            "channel_id": Number(params.id),
            "file_type": file_type,
        }
        const res = await dispatch(fetchMediasFiles(obj))
        console.log("medias" , res)
        if(res.payload.datas && res.payload.datas.length > 0){
            setMediaFiles(res.payload.datas)
        }
      }

      const handleRequestAccept = async () => {
        const obj = {
        "channel_id": Number(params.id),
        "partner_id": Number(currentPartnerID)
        }
        try {
        const res = await dispatch(acceptChatRequest(obj))
        console.log("accept chat request", res)
        if(res.payload.isFullFilled){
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
            icon: "success",
            title: "Successfully accepted chat request!!"
            });
            // setOffset(0)
            // fetchRequests()
            // allChatList('reset')
            fetchChatDetails()
            setIsRequestedChat(false)
        }
        } catch (error) {
        console.log(error)
        }
    }
    const handleRequestRejected = async () => {
        const obj = {
        "channel_id": Number(params.id),
        "partner_id": Number(currentPartnerID)
        }
        try {
        const res = await dispatch(rejectChatRequest(obj))
        console.log("reject chat request", res)
        if(res.payload.isFullFilled){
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
            icon: "success",
            title: "Successfully rejected chat request!!"
            });
            // setOffset(0)
            // fetchChatDetails()
            return navigate("/chat-list")
        }
        } catch (error) {
        console.log(error)
        }
    }

    const handleBlock = async () => {
              
        if(otherUserData.partner_id){
        const obj = {
            "action": "create",
            "block_partner_id": otherUserData.partner_id
        }

        // console.log(obj, otherUserData)
        const res = await dispatch(userBlockUnblock(obj))
        // console.log("block item",res)
        
        if(res.payload.isFullFilled){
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
            icon: "success",
            title: `Successfully blocked!!`
          });
        //   allChatList('reset')
        return navigate("/chat-list")
        }
        }
    }

    const getReactionIconsFunc = async () => {
        try {
            const res = await dispatch(getReactionIcons())

            console.log("reaction icons", res)
            if(res.payload.isFullFilled && res.payload.data.results && res.payload.data.results.length > 0){
                setReactionIcons(res.payload.data.results)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const handleReactMessage = async (id,icon) => {
        
        const obj = {
            
            "message_id": Number(id),
            "content":icon.name,
            "react_id":Number(icon.id)
            
        }

       
        try {
            const res = await dispatch(createReact(obj))

            console.log("create React", res)
            if(res.payload.isFullFilled){
                CallApi()
            }
        } catch (error) {
            console.log(error)
        }
    }
    const handleReactRemove = async (id,icon,newIcon) => {
    
        const obj = {
            
            "message_id": Number(id),
            "content":icon.content,
            "react_id":Number(icon.react_id)
            
        }

        console.log(icon)

       
        try {
            const res = await dispatch(removeReact(obj))

            console.log("delete React", res)
            if(res.payload.isFullFilled){
                // CallApi()
                handleReactMessage(id,newIcon)
            }
        } catch (error) {
            console.log(error)
        }
    }

    const onReactCountClick = async (id) => {
        
        const obj = {
            
            message_id: Number(id),
            
        }

       
        try {
            const res = await dispatch(getReactionList(obj))

            console.log("React", res)
            if(res.payload.isFullFilled){
                // CallApi()
                setReactionListIcons(res.payload.data)
                setReactionListModal(true)
                setActiveReactionListIcon(res.payload.data[0])
                setMessageID(id)
            }
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
    onMediasClick()
    },[mediaType])
    useEffect(() => {
    // console.log("otherUserData", otherUserData)
    getReactionIconsFunc()
    },[])

    const fetchReactedUsers = async (reset) => {
        if (isFetching.current) return; // Avoid duplicate API calls
        isFetching.current = true;
        setLoading(true);
        setOffset(0);
        const obj = {
                
            "message_id": Number(messageID),
            "react_id": Number(activeReactionListIcon.react_id),
            offset: reset === 'reset' ? 0 : offset,
            limit: 10,
        
        }

        console.log("reacted users",obj)
        try {
            const res = await dispatch(getReactedUsers(obj))

            console.log("reacted users", res)
            if(res.payload.isFullFilled){
                // CallApi()
                setReactedUsers(res.payload.data)
                // if(reset !== "reset"){

                    setOffset((prevOffset) => prevOffset + limit); // Increase offset
                // }
                // }else{
                //     setOffset(0);
                // }
                
            }
        } catch (error) {
            console.log(error)
        }finally {
            isFetching.current = false;
            setLoading(false);
          }
    }
    const loadMore = async () => {
        if (isFetching.current) return; // Avoid duplicate API calls
        isFetching.current = true;
        setLoading(true);

        const obj = {    
            "message_id": Number(messageID),
            "react_id": Number(activeReactionListIcon.react_id),
            offset: offset,
            limit: limit,
        }

        try {
            const res = await dispatch(getReactedUsers(obj));
            console.log("reacted users",obj)
            if (res.payload.data && res.payload.data.length > 0) {
            setReactedUsers((prevData) => {
                
                return [...prevData, ...res.payload.data]}); 
            setOffset((prevOffset) => prevOffset + limit);
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            isFetching.current = false;
            setLoading(false);
        }
    };

    const onReplyClick = (msg) => {
        console.log(msg)
        setReplyMsg(msg)
        setReceivedMsg({
            show: false
        });
        setFocusMsg({ show: false })
    }

    const scrollToMessage = (e,messageId) => {
        e.stopPropagation()
        const element = document.getElementById(`msg-${messageId}`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'center' });
          // Optional: add a highlight or flash effect
          element.classList.add('highlighted');
          setTimeout(() => {
            element.classList.remove('highlighted');
          }, 2000);
        }
      };
    useEffect(() => {
        if(activeReactionListIcon !== "" && messageID !== ""){
            
            fetchReactedUsers("reset")
        }
    },[activeReactionListIcon])

      

      
      

    return (
        <StyledOneToOneChat>
            {
                typingNames.length > 0 && <div className="typing-block">
                    {typingNames.join(', ')} typing. 
                </div>
            }
            {
                chatDetails &&
                chatDetails.channels[0].channel.channel_type === "channel" && blockedUsers !== "" && blockedUsersShow &&
                <div className="blocked-users-modal">
                    <div class="d-flex justify-content-end cursor-pointer mb-2">
                        <RxCross2 color="#D4AF37" size={20} onClick={() => setBlockedUsersShow(false)}/>
                    </div>
                    <TextCom color='#D4AF37'>There are users who you blocked ({blockedUsers}) in this group chat.</TextCom>
                </div>

            }
            
            
            <div className="chat-info">
                
                <div className="d-flex justify-content-start align-items-center gap-3">
                    
                    {/* {
                        otherUserData?.image_1920 &&
                        <img src={otherUserData?.image_1920} width='30px' height='30px' style={{ borderRadius: '50px' }} alt="" srcset="" />
                    } */}
                    {
                        chatDetails ?
                        chatDetails.channels[0].channel.channel_type === "chat" ?
                        // console.log("chat detail person", chatDetails.channels[0].channel.channelMembers)
                        chatDetails.channels[0].channel.channelMembers[0][1].map((person, index) => {
                            if(person.persona.partner.user.id !== currentUserID){
                                
                              return (
                              <>
                              <img src={person.persona.partner.image_1920} style={{width : "30px", height: "30px", borderRadius : "50%"}}/>
                              {/* {item.channel?.channel_type === "channel" ? item.name : chatMembers.length > 0 ? item.block_from.includes(Number(chatMembers.length > 0 ? chatMembers[0].persona.partner.id : 0)) ? "user@yc" : chatMembers.map((member) => {return member.persona.partner.name}) : "" */}
                              <TextCom color='#D4AF37'>{chatDetails.channels[0].block_from.includes(Number(person.persona.partner ? person.persona.partner.id : 0)) ? "user@yc" : person.persona.partner.name}</TextCom>
                              </>
                              )
                            }
                        })
                        :
                        <>
                        <HiMiniUserGroup size={30} fill="#D4AF37" />
                        <TextCom color='#D4AF37'>{message[0]?.record_name}</TextCom>
                        
                        </>
                        :
                        null
                    }
                    
                </div>
                <div>
                <ButtonCom className='px-3 mr-2' onClick={() => {
                    setIsMediasFilesOpen(true)
                    onMediasClick()}}>Medias</ButtonCom>
                {
                    chatDetails ?
                    chatDetails.channels[0].channel.channel_type === "channel" && 
                    <>
                    <ButtonCom className='px-3 mr-2' onClick={() => onParticipantsClick()}>Participants</ButtonCom>
                    <FaPlus color="#D4AF37" onClick={() => setModal(true)} />
                    </>
                    :
                    null
                }
                </div>
                
            </div>
            <div className={`message-block ${uniqueMsg.length === 0 && `d-flex justify-content-center align-items-center`}`}>
                {
                    uniqueMsg.length > 0 ?
                    uniqueMsg.map((msg,i) => {
                        // console.log(aldySeenId?.toString() === msg.id.toString())
                            if (!msg?.body?.includes('</a>')) {
                                
                                return (
                                    <div id={`msg-${msg.id}`} className={`${currentUserID === msg?.author?.user_id ? sentMessage : receivedMessage}`}>
                                        <img src={currentUserID === msg?.author?.user_id ? currentImg : otherUserData?.image_1920} width='40px' height='40px' alt="" srcset="" style={{ borderRadius: '50px' }} />
                                        {
                                            multiDelete.show &&
                                            <input type="checkbox" onClick={(e) => chooseMultiText(msg.id, e.target.checked)} />
                                        }
                                        <div className="receive-msg" onClick={() => [currentUserID === msg?.author?.user_id ? setFocusMsg({ ...msg, show: true }) : setReceivedMsg({...msg,show:true})]}>
                                            {
                                                msg.parentMessage && msg.parentMessage.id !== "" && 
                                                <div className="parent-msg-block" onClick={(e) => scrollToMessage(e,msg.parentMessage.id)}>
                                                    {
                                                        msg.parentMessage.attachment_ids && msg.parentMessage.attachment_ids.length > 0 &&
                                                        <img src={`${window.location.origin}/mail/channel/${params.id}/image/${msg.parentMessage.attachment_ids[0].id}`} />
                                                    }
                                                    <div>
                                                        <TextCom color="black">{msg.parentMessage?.author.name}</TextCom>
                                                        {/* <TextCom color="black">{msg.parentMessage?.body.replace(/<\/?p>/g, '')}</TextCom> */}
                                                        <TextCom>{formatMessageWithMentions(msg.parentMessage?.body, msg.mention_ids || [])}</TextCom>
                                                    </div>
                                                    
                                                </div>
                                            }
                                            {/* <TextCom >{msg?.body.replace(/<\/?p>/g, '')} </TextCom> */}
                                            <TextCom>{formatMessageWithMentions(msg.body, msg.mention_ids || [])}</TextCom>
                                            
                                            {
                                                // console.log("attachment",msg.body, msg.attachment_ids)
                                                // msg.attachment_ids && msg.attachment_ids.length > 0 ? 
                                                msg.attachment_ids.map((attachemnt) => {
                                                    console.log("attachment",attachemnt)
                                                    // fetchMessageImage(attachemnt)
                                                    if(attachemnt.mimetype.includes("image")){

                                                        return (
                                                            <FullscreenImage
                                                            src={`${window.location.origin}/mail/channel/${params.id}/image/${attachemnt.id}`}
                                                            alt="Sample Image"
                                                          />
                                                        )
                                                    }else{
                                                        return (
                                                            <video style={{width : '200px'}} controls>

                                                                <source  src={`${window.location.origin}/mail/channel/${params.id}/image/${attachemnt.id}`}></source>
                                                            </video>
                                                    )
                                                    }
                                                })
                                                // :
                                                // <></>
                                            }
                                            
                                        </div>
                                        {
                                            currentUserID !== msg?.author?.user_id && 
                                            <div className="d-flex gap-2 align-items-center">
                                                <div className="msg-react-trig-container">
                                                    <div 
                                                        className="msg-react-trig cursor-pointer" 
                                                        onClick={() => toggleIcons(i)}
                                                    >
                                                        {
                                                            msg.already_react ? <IoIosHeart color="#D4AF37" size="20" /> : <IoIosHeartEmpty color="#D4AF37" size="20" />
                                                        }
                                                        
                                                    </div>
                                                    {visibleIndex === i && reactionIcons.length > 0 && (
                                                        <div className="msg-react-icons">
                                                            {
                                                                reactionIcons.map((icon,index) => {
                                                                    return <p className="cursor-pointer" onClick={() => {
                                                                        if(msg.already_react){
                                                                            handleReactRemove(msg.id,msg.react_info,icon)
                                                                        }else{
                                                                            handleReactMessage(msg.id,icon)
                                                                        }
                                                                    }}>{icon.name}</p>
                                                                })
                                                            }
                                                            
                                                        </div>
                                                    )}
                                                </div>
                                                {msg.total_react_count && msg.total_react_count > 0 ? <TextCom color='#D4AF37' className="cursor-pointer" onClick={() => onReactCountClick(msg.id)}>{msg.total_react_count}</TextCom> : ""}
                                            </div>
                                        }
                                        {
                                        //    console.log("check seen",aldySeenId?.toString(), Number(msg.author.user_id) === Number(currentUserID))
                                        (msg.seen_ids.length > 0 && Number(msg.author.user_id) === Number(currentUserID) && i === uniqueMsg.length - 1) ?
                                        <button onClick={() => {
                                            setAldySeenUsers(msg.seen_ids)
                                            setSeenModal(true)}}>

                                        
                                        <DoubleTicks />
                                        </button>
                                        :
                                        aldySeenId?.toString() === msg.id.toString() && Number(msg.author.user_id) === Number(currentUserID) && 
                                        <button onClick={() => {
                                            console.log("seen modal")
                                            setSeenModal(true)}}>
                                        <DoubleTicks />
                                        </button>
                                        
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
            <div className="image-preview-container" style={{ display: 'flex', flexWrap: 'wrap' }}>
                {previews.map(renderPreview)}
            </div>
            {
                isRequestedChat ? 
                 <div className="chat-request-prompt d-flex align-items-center flex-column">
                
                <TextCom color='#D4AF37' size="16" className="text-center">If you accept, Mg Mg will be able to call and message you. And he may see info like your Active, Offline status.</TextCom>
                <div className="d-flex gap-3 align-items-center justify-content-center mt-2">
                    <ButtonCom bgColor="#D4AF37" onClick={() => handleRequestAccept()}>Accept</ButtonCom>
                    <ButtonCom bgColor="transparent" bordercolor="#D4AF37" color="#D4AF37" size={16} onClick={() => handleRequestRejected()}>Delete</ButtonCom>
                    <ButtonCom bgColor="transparent" bordercolor="#D4AF37" color="#D4AF37" size={16} onClick={() => handleBlock()}>Block</ButtonCom>
                </div>
            </div> 
            :
            <div className="message-func d-flex align-items-center">
            {
                multiDelete.show ?
                    <div className="d-flex justify-content-center w-100 align-items-center gap-4">
                        <ButtonCom onClick={() => setMultiDelete({ show: false, data: [] })}>Cancel</ButtonCom>
                        <ButtonCom onClick={() => multiDeleteForEveryOne()}>Delete Selected Message</ButtonCom>
                    </div>
                    :
                    <div style={{opacity : disableKeyboard ? "0.4" : "1"}} className="d-flex align-items-center justify-content-between w-100 px-3 position-relative">
                        {
                            replyMsg && replyMsg !== "" && 
                            <div className="position-absolute reply-msg-block">
                                <TextCom className="">Replying to <b>"{replyMsg?.body.replace(/<\/?p>/g, '')}"</b></TextCom>
                                <MdCancel className="cursor-pointer" onClick={() => setReplyMsg("")}/>
                            </div>
                        }
                        <label className="file-select px-3" for="file">
                            <FaImage fill="#D4AF37" size={30} className="file-select-icon"/>
                            <input type="file" id="file" accept="image/*,video/*" multiple onChange={handleFileChange}/>  
                        </label>
                        <div className="input-style" >
                        {
                            chatDetails &&
                            chatDetails.channels[0].channel.channel_type === "channel" ? 
                                <MentionsInput color="#D4AF37" onFocus={handleFocus}
                                onBlur={handleBlur} placeholder="Aa" allowSuggestionsAboveCursor={true}  disabled={disableKeyboard} value={typeMsg} onKeyDown={(e) => handleKeyPress(e)} onChange={(event, newValue, newPlainTextValue, mentions) => {
                                console.log(newValue, newPlainTextValue, mentions,chatMembersPartners)
                                setTypeMsg(event.target.value)
                                setTypeMsgPlain(newPlainTextValue)
                              //   setEditPlainText(newPlainTextValue)
                                // let mentioned_users = []
                                // if(mentions && mentions.length > 0){
                                //   mentioned_users = [...mentioned_users,...mentions.map(mention => mention.id)];
                                //   mentioned_users = [...new Set(mentioned_users)]
                                // }
                                // setMentionedUsers(mentioned_users)
                                setMentionedUsers(mentions)
                                console.log("mention", mentions)
                                }} className="text-area" style={{width : "100%",color:"#D4AF37"}}>
                                <Mention data={chatMembersPartners} renderSuggestion={(suggestion, search, highlightedDisplay, index, focused) => {
                                    console.log("highlightedDisplay",suggestion)
                                    return <div className="mb-2">
                                        <img src={suggestion.image} width="30px" height="30px" style={{borderRadius:'50px'}} alt="" />
                                        {highlightedDisplay}</div>
                                }} markup='@[__display__](__id__)' appendSpaceOnAdd = 'true' displayTransform={(id, display) => {return `@${display}`}}/>
                              </MentionsInput>
                            :
                            <input type="text" onFocus={handleFocus}
                            onBlur={handleBlur} placeholder="Aa"  disabled={disableKeyboard} value={typeMsg} onKeyDown={(e) => handleKeyPress(e)} onChange={(e) => setTypeMsg(e.target.value)} />
                        }
                            

                        
                        </div>
                        <IoIosSend fill="#D4AF37" size={30} onClick={() => submitMsg()} />
                    </div>
                }
            </div>
            }
            

            {/* <div className="chat-request-prompt d-flex align-items-center flex-column">
                
                <TextCom color='#D4AF37' size="16" className="text-center">If you accept, Mg Mg will be able to call and message you. And he may see info like your Active, Offline status.</TextCom>
                <div className="d-flex gap-3 align-items-center justify-content-center mt-2">
                    <ButtonCom bgColor="#D4AF37">Accept</ButtonCom>
                    <ButtonCom bgColor="transparent" bordercolor="#D4AF37" color="#D4AF37" size={16} >Delete</ButtonCom>
                    <ButtonCom bgColor="transparent" bordercolor="#D4AF37" color="#D4AF37" size={16}>Block</ButtonCom>
                </div>
            </div> */}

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
                <ButtonCom onClick={()=>{onReplyClick(receiveMsg)}}>Reply</ButtonCom>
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
                                <ButtonCom onClick={()=>{onReplyClick(focusMsg)}}>Reply</ButtonCom>
                                <ButtonCom onClick={()=>[copyToClipboard(focusMsg?.body.replace(/<\/?p>/g, ''))]}>Copy</ButtonCom>
                                <ButtonCom onClick={() => setUpdateMsg({ show: true, text: focusMsg.body.replace(/<\/?p>/g, '') })}>Edit</ButtonCom>
                                <ButtonCom onClick={() => deleteOnlyme()}>Delete For Me</ButtonCom>
                                <ButtonCom onClick={() => deleteForEveryone()}>Delete For Everyone</ButtonCom>
                                <ButtonCom onClick={() => [setMultiDelete({ show: true }), setFocusMsg({ ...focusMsg, show: false })]}>Selete Multi Delete</ButtonCom>
                            </div>
                    }
                </div>

            </PureModal>

            <PureModal
                replace={true}
                isOpen={participantsModal}
                scrollable={true}
                onClose={() => {
                    setParticipantsModal(false);
                    return true;
                }}
            >
                <div className="modalForm">
                    <TextCom color='#D4AF37'>Members</TextCom>
                    <div className="mt-3" style={{height : "300px", overflow : "auto"}}>
                    {
                        chatDetails ?
                        chatDetails.channels[0].channel.channel_type === "channel" &&
                        // console.log("chat detail person", chatDetails.channels[0].channel.channelMembers)
                        chatMembers && chatMembers.length > 0 && chatMembers.map((person, index) => {
                            // if(person.persona.partner.user.id !== currentUserID){
                              return (
                                <div className="d-flex align-items-center justify-content-between">
                              <Link to={`/profile/${person.persona.partner.user.id}/${person.persona.partner.id}`} className="d-flex align-items-center gap-2 my-3">
                                <div className="position-relative">
                                    <img src={person.persona.partner.image_1920} style={{width : "30px", height: "30px", borderRadius : "50%"}}/>
                                    <div className={`position-absolute top-0 right-0 ${person.persona.partner.im_status === "offline" ? 'red' : 'green'}`}></div>
                                </div>
                              <TextCom color='#D4AF37'>{person.persona.partner.name}</TextCom>
                              {
                                person.persona.partner.owner &&
                                <>
                                <TextCom color='red'>(owner)</TextCom>
                                
                                </>
                              }
                              
                              </Link>
                              {
                                person.persona.partner.owner && person.persona.partner.user.id === currentUserID &&
                                <ButtonCom onClick={() => onAdminLeaveClick()}>Leave</ButtonCom>
                              }
                              {
                                
                              isOwner ?
                              
                              person.persona.partner.user.id !== currentUserID && 
                              <div className="d-flex align-items-center gap-2">
                                  <ButtonCom onClick={() => onOwnerTransferClick(person.persona.partner.id)}>Transfer</ButtonCom>
                                  <ButtonCom onClick={() => onKickClick(person.persona.partner.id)}>Kick</ButtonCom>
                                  
                              </div>
                                :
                                person.persona.partner.user.id === currentUserID && <ButtonCom onClick={() => onLeaveClick()}>Leave</ButtonCom>
                                
                              }
                              </div>
                              )
                            // }
                        })
                        :
                        null
                    }
                    </div>
                </div>

            </PureModal>
            
            <PureModal
                replace={true}
                isOpen={leaveModal}
                scrollable={true}
                onClose={() => {
                    setLeaveModal(false);
                    return true;
                }}
            >
                <div className="modalForm">
                    <TextCom color='#D4AF37'>Leave Group?</TextCom>
                    <div className="mt-3 d-flex justify-content-center align-items-center gap-3" style={{height : "100px", overflow : "auto"}}>
                        <ButtonCom className="py-2 px-4" onClick={() => setLeaveModal(false)}>No</ButtonCom>
                        <ButtonCom className="py-2 px-4" onClick={() => leaveMemberFunc()}>Yes</ButtonCom>
                    </div>
                </div>

            </PureModal>

            <PureModal
                replace={true}
                isOpen={adminLeaveModal}
                scrollable={true}
                onClose={() => {
                    setAdminLeaveModal(false);
                    return true;
                }}
            >
                <div className="modalForm">
                    <TextCom color='#D4AF37'>You will have to transfer group owner to be able to leave.</TextCom>
                    <div className="mt-3 d-flex justify-content-center align-items-center gap-3" >
                        <ButtonCom className="py-2 px-4" onClick={() => setAdminLeaveModal(false)}>Close</ButtonCom>
                        
                    </div>
                </div>

            </PureModal>

            <PureModal
                replace={true}
                isOpen={ownerTransferModal}
                scrollable={true}
                onClose={() => {
                    setOwnerTransferModal(false);
                    return true;
                }}
            >
                <div className="modalForm">
                    <TextCom color='#D4AF37'>Transfer group ownership to this user?</TextCom>
                    <div className="mt-3 d-flex justify-content-center align-items-center gap-3" >
                        <ButtonCom className="py-2 px-4" onClick={() => setOwnerTransferModal(false)}>No</ButtonCom>
                        <ButtonCom className="py-2 px-4" onClick={() => transferOwnerFunc()}>Yes</ButtonCom>
                    </div>
                </div>

            </PureModal>

            <PureModal
                replace={true}
                isOpen={kickModal}
                scrollable={true}
                onClose={() => {
                    setKickModal(false);
                    return true;
                }}
            >
                <div className="modalForm">
                    <TextCom color='#D4AF37'>Kick this user from this group?</TextCom>
                    <div className="mt-3 d-flex justify-content-center align-items-center gap-3" style={{height : "100px", overflow : "auto"}}>
                        <ButtonCom className="py-2 px-4" onClick={() => setKickModal(false)}>No</ButtonCom>
                        <ButtonCom className="py-2 px-4" onClick={() => kickMemberFunc()}>Yes</ButtonCom>
                    </div>
                </div>

            </PureModal>
            <PureModal
                replace={true}
                isOpen={seenModal}
                scrollable={true}
                onClose={() => {
                    setSeenModal(false);
                    return true;
                }}
            >
                <div className="modalForm">
                    <TextCom color='#D4AF37'>Seen by</TextCom>
                    <div className="mt-3" style={{height : "300px", overflow : "auto"}}>
                    {
                        chatDetails ?
                        chatDetails.channels[0].channel.channel_type === "channel" &&
                        // console.log("chat detail person", chatDetails.channels[0].channel.channelMembers)
                        aldySeenUsers && aldySeenUsers.length > 0 && aldySeenUsers.map((person, index) => {
                            // if(person.persona.partner.user.id !== currentUserID){
                              return (
                                <div className="d-flex align-items-center justify-content-between">
                              <div className="d-flex align-items-center gap-2 my-3">
                                <div className="position-relative">
                                    <img src={person.partner_image} style={{width : "30px", height: "30px", borderRadius : "50%"}}/>
                                    
                                </div>
                              <TextCom color='#D4AF37'>{person.partner_name}</TextCom>
                              
                              
                              </div>
                              
                              </div>
                              )
                            // }
                        })
                        :
                        null
                    }
                    </div>
                </div>

            </PureModal>

            <PureModal
                replace={true}
                isOpen={isMediasFilesOpen}
                scrollable={true}
                onClose={() => {
                    setIsMediasFilesOpen(false);
                    return true;
                }}
            >
                <div className="modalForm">
                <div className='d-flex justify-content-center align-items-center gap-4 mb-3'>
                    <div onClick={() => setMediaType('media')} className='cursor-pointer p-2 rounded' style={mediaType === 'media' ? {backgroundColor : '#D4AF37',color : "black"} : {color : 'white'}}>
                        Images
                    </div>
                    <div onClick={() => setMediaType('file')} className='cursor-pointer p-2 rounded' style={mediaType === 'file' ? {backgroundColor : '#D4AF37',color : "black"} : {color : 'white'}}>
                        Videos
                    </div>
                </div>
                    <div className="mt-3 chat-medias gap-3" >
                        {
                            mediaFiles && mediaFiles.length > 0 ?
                            mediaFiles.map((item) => {
                                const currentOrigin = window.location.origin; 
                                const parsedUrl = new URL(item.url); 
                                parsedUrl.protocol = window.location.protocol; 
                                parsedUrl.host = window.location.host; 
                                console.log("type of file" , item)
                                
                                if(item.mimetype.includes("image")){
                                    return (
                                        <FullscreenImage src={ parsedUrl.toString()} alt="sample image"/>
                                        // <img className="chat-medias-item" src={ parsedUrl.toString()} />
                                    )
                                }else{
                                    // <embed src= width="800px" height="2100px" />
                                    return(

                                    
                                    <video className="chat-medias-item" controls>
                                        <source src={item.url} ></source>
                                    </video>
                                    )
                                }
                                
                            })
                            :
                            <></>
                        }
                    </div>
                </div>

            </PureModal>

            <PureModal
                replace={true}
                isOpen={reactionListModal}
                scrollable={true}
                onClose={() => {
                    setReactionListModal(false);
                    return true;
                }}
            >
                
                <div className="modalForm small-padding">
                    <TextCom color='#D4AF37' className="text-center">Message Information</TextCom>
                    <div className="d-flex gap-2 align-items-center mt-3">
                        {
                            reactionListIcons && reactionListIcons.length >0 && reactionListIcons.map((icon,index) => {
                                return (
                                    <div onClick={() => {
                                        setActiveReactionListIcon(icon)
                                        
                                        }} className={`d-flex gap-2 align-items-center reacted-list-icon cursor-pointer ${icon.react_id === activeReactionListIcon.react_id ? "active" : ""}`}>
                                        <p>{icon.content}</p>
                                        <p>{icon.count}</p>
                                    </div>
                                )
                            })
                        }
                        
                    </div>
                    <div className="mt-3">
                        {
                            reactedUsers && reactedUsers.length > 0 && reactedUsers.map((user) => {
                                return(
                                    <Link to={`/profile/${user.user_id}/${user.partner_id}`} className="reacted-user mb-2">
                                        <div className="reacted-user-profile">
                                            <img src={user.image} />
                                            <p>{user.partner_name}</p>
                                        </div>
                                        <p>{activeReactionListIcon.content}</p>
                                    </Link>
                                )
                            })
                        }
                        <TextCom color={'#D4AF37'} size={'18'} onClick={loadMore} disabled={loading} className="text-center">
                        {loading ? "Loading..." : "Load More"}
                        </TextCom>
                        
                    </div>
                </div>

            </PureModal>
        </StyledOneToOneChat>
    )
}

export { OneToOneChat }