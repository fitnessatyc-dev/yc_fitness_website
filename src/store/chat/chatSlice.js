import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'
const initialState = {
};

export const callAllChannel = createAsyncThunk('chatSlice/allMessage', async (data, thunkAPI) => {
  return await sendAPI('getAllChannel', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const getCallHistory = createAsyncThunk('chatSlice/getCallHistory', async (data, thunkAPI) => {
  return await sendAPI('getCallHistory', 'POST', data).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const getNotis = createAsyncThunk('chatSlice/getNotis', async (data, thunkAPI) => {
  console.log("Notis", data)
  return await sendAPI('getNotis', 'POST', data).then((res) => {
    console.log("Notis", res)
    return res.result
  }).catch((error) => {
    return error
  })
})

export const callChatMembers = createAsyncThunk('chatSlice/chatMembers', async (data, thunkAPI) => {
  console.log("chat members", data)
  return await sendAPI('getChatMembers', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})

export const leaveMember = createAsyncThunk('chatSlice/leaveMember', async (data, thunkAPI) => {
  console.log("chat members", data)
  return await sendAPI('leaveMember', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})




export const callGroupChatID = createAsyncThunk('chatSlice/getChannelID',async(data)=>{
  return await sendAPI('getChannelID', 'POST', data,null,true).then((res) => {
    console.log('callGroupChat',res)
    return res.result
  }).catch((error) => {
    return error
  })
})


export const callSpecificMessage = createAsyncThunk('chatSlice/specificMessage', async (data, thunkAPI) => {
  return await sendAPI('getSpecificMessage', 'POST', data,null,true).then((res) => {
    console.log("specific message",res.result)
    return res.result
  }).catch((error) => {
    return error
  })
})
export const seenMessage = createAsyncThunk('chatSlice/seenMessage', async (data, thunkAPI) => {
  return await sendAPI('seenMessage', 'POST', data,null,false).then((res) => {
    
    return res.result
  }).catch((error) => {
    return error
  })
})
export const startTyping = createAsyncThunk('chatSlice/startTyping', async (data, thunkAPI) => {
  return await sendAPI('startTyping', 'POST', data,null,false).then((res) => {
    
    return res.result
  }).catch((error) => {
    return error
  })
})
export const stopTyping = createAsyncThunk('chatSlice/stopTyping', async (data, thunkAPI) => {
  return await sendAPI('stopTyping', 'POST', data,null,false).then((res) => {
    
    return res.result
  }).catch((error) => {
    return error
  })
})

export const pushMessage = createAsyncThunk('chatSlice/sendMessage', async (data, thunkAPI) => {
  return await sendAPI('sendMessage', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})

export const archiveChat =  createAsyncThunk('chatSlice/archiveChat', async (data) => {
  return await sendAPI('archiveChat', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const deleteConvo =  createAsyncThunk('chatSlice/deleteConvo', async (data) => {
  return await sendAPI('deleteConvo', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const acceptChatRequest =  createAsyncThunk('chatSlice/acceptChatRequest', async (data) => {
  return await sendAPI('acceptChatRequest', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const createReact =  createAsyncThunk('chatSlice/createReact', async (data) => {
  return await sendAPI('createReact', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const removeReact =  createAsyncThunk('chatSlice/removeReact', async (data) => {
  return await sendAPI('removeReact', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const getReactionList =  createAsyncThunk('chatSlice/getReactionList', async (data) => {
  return await sendAPI('getReactionList', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const getReactedUsers =  createAsyncThunk('chatSlice/getReactedUsers', async (data) => {
  return await sendAPI('getReactedUsers', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const getAgoraDetails =  createAsyncThunk('chatSlice/getAgoraDetails', async (data) => {
  return await sendAPI('getAgoraDetails', 'POST', data,`/${data.channel_id}`,true).then((res) => {
    return res.result
  })
})
export const acceptIncomingCall =  createAsyncThunk('chatSlice/acceptIncomingCall', async (data) => {
  return await sendAPI('acceptIncomingCall', 'POST', data,`/${data.id}`,true).then((res) => {
    return res.result
  })
})
export const rejectIncomingCall =  createAsyncThunk('chatSlice/rejectIncomingCall', async (data) => {
  return await sendAPI('rejectIncomingCall', 'POST', data,`/${data.id}/${data.user_id}`,true).then((res) => {
    return res.result
  })
})
export const leaveCall =  createAsyncThunk('chatSlice/leaveCall', async (data) => {
  return await sendAPI('leaveCall', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const getCallQueue =  createAsyncThunk('chatSlice/getCallQueue', async (data) => {
  return await sendAPI('getCallQueue', 'POST', data,null,true).then((res) => {
    return res.result
  })
})

export const ownerTransfer = createAsyncThunk('chatSlice/ownerTransfer', async (data) => {
  return await sendAPI('ownerTransfer', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const rejectChatRequest =  createAsyncThunk('chatSlice/rejectChatRequest', async (data) => {
  return await sendAPI('rejectChatRequest', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const unarchiveChat =  createAsyncThunk('chatSlice/unarchiveChat', async (data) => {
  return await sendAPI('unarchiveChat', 'POST', data,null,true).then((res) => {
    return res.result
  })
})
export const uploadImage = createAsyncThunk('chatSlice/uploadImage', async (data, thunkAPI) => {
  return await sendAPI('uploadImage', 'POST', data,null,true, true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const fetchMsgImage = createAsyncThunk('chatSlice/fetchMsgImage', async (data, thunkAPI) => {
  const {channel_id, attachment_id} = data
  return await sendAPI('fetchMsgImage', 'GET', {},`/${channel_id}/attachment/${attachment_id}`,true,).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})

export const getDeleteForMe = createAsyncThunk('chatSlice/deleteForMe', async (data, thunkAPI) => {
  return await sendAPI('deleteForMe', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const fetchMediasFiles = createAsyncThunk('chatSlice/fetchMediasFiles', async (data, thunkAPI) => {
  return await sendAPI('fetchMediasFiles', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})

export const getDeleteForEveryone = createAsyncThunk('chatSlice/deleteForEveryone', async (data, thunkAPI) => {
  return await sendAPI('deleteForEveryone', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const sendHideMessage = createAsyncThunk('chatSlice/hideMessage', async (data, thunkAPI) => {
  return await sendAPI('hideMessage', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})
export const getUpdateMessage = createAsyncThunk('chatSlice/updateMessage', async (data, thunkAPI) => {
  return await sendAPI('updateMessage', 'POST', data,null,true).then((res) => {
    return res.result
  }).catch((error) => {
    return error
  })
})

const chatSlice = createSlice({
    name: 'chatSlice',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
      builder
        .addMatcher(isPendingAction('chatSlice/'), state => ({
          ...state,
          isLoading: true,
          error: null,
        }))
        .addMatcher(isFulfilledAction('chatSlice/'), (state, action) => {
          let tmp = action.type.split('/')
          return {
            ...state,
            [tmp[1] + '_data']: action.payload,
            isLoading: false,
            error: null,
          }
        })
        .addMatcher(isRejectedAction('chatSlice/'), (state, action) => ({
          ...state,
          isLoading: false,
          error: action.payload,
        }))
    }
  })
  export default chatSlice.reducer;