import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'
const initialState = {
};


export const sendCreatePost = createAsyncThunk('socialSlice/createPost', async (data) => {
  return await sendAPI('createPost', 'POST', data).then((res) => {
    return res.result
  })
})
export const sendUpdatePost = createAsyncThunk('socialSlice/createPost', async (data) => {
  const { id, ...props } = data
  return await sendAPI('mainPost', 'POST', props, `/${id}/update`).then((res) => {
    return res.result
  })
})
export const sendDeletePost = createAsyncThunk('socialSlice/deletePost', async (data) => {
  return await sendAPI('deletePost', 'POST', null, `/${data}/delete`).then((res) => {
    return res.result
  })
})
export const sendWhoViewed = createAsyncThunk('socialSlice/whoViewed', async (data) => {
  return await sendAPI('whoViewed', 'POST', data).then((res) => {
    return res.result
  })
})
export const sendWhoReacted = createAsyncThunk('socialSlice/whoReacted', async (data) => {
  return await sendAPI('whoReacted', 'POST', data).then((res) => {
    return res.result
  })
})

export const sendWhoShared = createAsyncThunk('socialSlice/whoShared', async (data) => {
  return await sendAPI('whoShared', 'POST', data).then((res) => {
    return res.result
  })
})
export const getMainPost = createAsyncThunk('socialSlice/mainPost', async (data) => {
  return await sendAPI('mainPost', 'POST', data).then((res) => {
    return res.result
  })
})
const SocialSlice = createSlice({
  name: 'socialSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isPendingAction('socialSlice/'), state => ({
        ...state,
        isLoading: true,
        error: null,
      }))
      .addMatcher(isFulfilledAction('socialSlice/'), (state, action) => {
        let tmp = action.type.split('/')
        return {
          ...state,
          [tmp[1] + '_data']: action.payload,
          isLoading: false,
          error: null,
        }
      })
      .addMatcher(isRejectedAction('socialSlice/'), (state, action) => ({
        ...state,
        isLoading: false,
        error: action.payload,
      }))
  }
})
export default SocialSlice.reducer;
