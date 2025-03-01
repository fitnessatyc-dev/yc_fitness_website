import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'

const initialState = {
  // BankInfo_data:{status:'idle'},
  // theme_data:{status:'idle'}

}

export const getAllShopList = createAsyncThunk('shopSlice/getAllShopList', async (data) => {
  return await sendAPI('shopList', 'POST', data).then((res) => {
    console.log('res', res);
    return res.result
  })
})
export const getShopReviews = createAsyncThunk('shopSlice/getShopReviews', async (data) => {
  return await sendAPI('getShopReviews', 'POST', data).then((res) => {
    console.log('res', res);
    return res.result
  })
})

export const getHistory = createAsyncThunk('shopSlice/getHistory', async (data) => {
  return await sendAPI('getHistory', 'POST', data).then((res) => {
    console.log('res', res);
    return res.result
  })
})

export const getAllShopPostList = createAsyncThunk('shopSlice/getAllShopPostList', async (data) => {
  return await sendAPI('shopPostList', 'POST', data).then((res) => {
    return res.result
  })
})
export const rateCreate = createAsyncThunk('shopSlice/rateCreate', async (data) => {
  return await sendAPI('rateCreate', 'POST', data).then((res) => {
    return res.result
  })
})
export const rateDelete = createAsyncThunk('shopSlice/rateDelete', async (data) => {
  return await sendAPI('rateDelete', 'POST', null, `/${data}/delete`).then((res) => {
    return res.result
  })
})
export const rateCheck = createAsyncThunk('shopSlice/rateCheck', async (data) => {
  return await sendAPI('rateCheck', 'POST', null, `/${data}`).then((res) => {
    return res.result
  })
})

export const createRemoveReact = createAsyncThunk('shopSlice/createRemoveReact', async (data) => {
  return await sendAPI('createRemoveReact', 'POST', data).then((res) => {
    return res.result
  })
})
export const reactedList = createAsyncThunk('shopSlice/reactedList', async (data) => {
  return await sendAPI('reactedList', 'POST', data).then((res) => {
    return res.result
  })
})

export const mainCommentCreate = createAsyncThunk('shopSlice/mainCommentCreate', async (data) => {
  return await sendAPI('commentCreate', 'POST', data).then((res) => {
    return res.result
  })
})
export const subCommentCreate = createAsyncThunk('shopSlice/subCommentCreate', async (data) => {
  return await sendAPI('commentCreate', 'POST', data).then((res) => {
    return res.result
  })
})
export const commentList = createAsyncThunk('shopSlice/commentList', async (data) => {
  return await sendAPI('commentList', 'POST', data).then((res) => {
    return res.result
  })
})

export const getSingleShop = createAsyncThunk('shopSlice/singleShop', async (data) => {
  return await sendAPI('singleShop', 'POST', data).then((res) => {
    return res.result
  })
})
export const createShop = createAsyncThunk('shopSlice/createShop', async (data) => {
  return await sendAPI('createShopAPI', 'POST', data).then((res) => {
    return res.result
  })
})
export const updateShop = createAsyncThunk('shopSlice/updateShop', async (data) => {
  const { shopID, ...props } = data
  // console.log('body', shopID, props)
  return await sendAPI('updateShopAPI', 'POST', props, `/${shopID}/update`).then((res) => {
    return res.result
  })
})
export const deleteShop = createAsyncThunk('shopSlice/deleteShop', async (data) => {
  const { shopID, ...props } = data
  return await sendAPI('updateShopAPI', 'POST', null, `/${shopID}/delete`).then((res) => {
    return res.result
  })
})
export const createPost = createAsyncThunk('shopSlice/createShop', async (data) => {
  return await sendAPI('createShopPostAPI', 'POST', data).then((res) => {
    return res.result
  })
})
export const deletePost = createAsyncThunk('shopSlice/deletePost', async (data) => {
  return await sendAPI('deletePostAPI', 'POST', null, `/${data}/delete`).then((res) => {
    return res.result
  })
})

export const editPost = createAsyncThunk('shopSlice/editPost', async (data) => {
  const { shopID, ...props } = data
  return await sendAPI('editPostAPI', 'POST', props, `/${shopID}/update`).then((res) => {
    return res.result
  })
})
export const deleteShopComment = createAsyncThunk('shopSlice/deleteShopComment', async (data) => {
  return await sendAPI('deleteUpdateShopComment', 'POST', null, `/${data}/delete`).then((res) => {
    return res.result
  })
})
export const updateShopComment = createAsyncThunk('shopSlice/updateShopComment', async (data) => {
  const { shopPostID, ...props } = data
  return await sendAPI('deleteUpdateShopComment', 'POST', props, `/${shopPostID}/update`).then((res) => {
    return res.result
  })
})
const shopSlice = createSlice({
  name: 'shopSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isPendingAction('shopSlice/'), state => ({
        ...state,
        isLoading: true,
        error: null,
      }))
      .addMatcher(isFulfilledAction('shopSlice/'), (state, action) => {
        let tmp = action.type.split('/')
        return {
          ...state,
          [tmp[1] + '_data']: action.payload,
          isLoading: false,
          error: null,
        }
      })
      .addMatcher(isRejectedAction('shopSlice/'), (state, action) => ({
        ...state,
        isLoading: false,
        error: action.payload,
      }))
  }
})
export default shopSlice.reducer;