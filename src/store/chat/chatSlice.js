import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'
const initialState = {
};

export const callAllChannel = createAsyncThunk('chatSlice/allMessage', async (data, thunkAPI) => {
  return await sendAPI('getAllChannel', 'POST', null,null,true).then((res) => {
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

export const getDeleteForMe = createAsyncThunk('chatSlice/deleteForMe', async (data, thunkAPI) => {
  return await sendAPI('deleteForMe', 'POST', data,null,true).then((res) => {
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