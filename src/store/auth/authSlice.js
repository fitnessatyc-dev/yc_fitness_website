import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'
import { PostMemberPlan } from '../memberplan/memberplanSlice';
const initialState = {
  // user: [],
  // status: 'idle',
  // error: null,
  // reserved: [],
  userRegister_data: { status: 'idle' },
  userLogin_data: { status: 'idle' }
};

export const userLogin = createAsyncThunk('authSlice/userLogin', async (data, thunkAPI) => {
  console.log(data, 'data')
  const userData = data;
  return await sendAPI('loginAPI', 'POST', data).then((res) => {
    console.log('res from login slice:>> ', res);
    if (res.result && res.result.isFullFilled) {
      PostMemberPlan({ userIds: res.result?.data?.user?.id || res.result.data?.data?.user?.id })
      localStorage.setItem('token', 'logged')
    }
    const obj = {
      ...res.result,
      user : userData.phone,
      pwd : userData.password
    }
    return obj
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})
export const bankInfoAPI = createAsyncThunk('authSlice/bankInfoAPI', async (data, thunkAPI) => {
  console.log(data, 'data')
  return await sendAPI('bankInfoAPI', 'POST', data).then((res) => {
    console.log('res from bankInfo :>> ', res);
    // if(res.result.data.data.token){
    //   localStorage.setItem('token',res.result.data.data.token)
    // }
    return res.result
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})
export const userRegister = createAsyncThunk('authSlice/userRegister', async (data, thunkAPI) => {
  console.log(data, 'data')
  return await sendAPI('registerAPI', 'POST', data).then((res) => {
    console.log('res from slice:>> ', res);
    return res.result
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})
export const userOtp = createAsyncThunk('authSlice/userOtp', async (data, thunkAPI) => {
  return await sendAPI('otpAPI', 'POST', data).then((res) => {
    console.log('res.result :>> ', res.result);
    if (res.result.data.token) {
      localStorage.setItem('token', res.result.data.token)
    }
    console.log('asdfasdfsdfsf', res.result.data.user.id);
    thunkAPI.dispatch(GetUser(res.result.data.user.id))
    return res.result
  }).catch((error) => {
    return error
  })
})

export const forgotPassword = createAsyncThunk('authSlice/forgotPassword', async (data, thunkAPI) => {
  return await sendAPI('forgotPasswordAPI', 'POST', data).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})
export const otpValidate = createAsyncThunk('authSlice/otpValidate', async (data, thunkAPI) => {
  return await sendAPI('otpValidateAPI', 'POST', data).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})
export const GetUser = createAsyncThunk('authSlice/user', async (data) => {
  // console.log('data adasfds:>> ', data);
  const datas = `/${data}`
  return await sendAPI('getUserAPI', 'POST', null, datas).then((res) => {
    console.log('resget :>> ', res);
    return res.result.data
  })
})
export const GetOtherUser = createAsyncThunk('authSlice/otherUser', async (data) => {
  // console.log('data adasfds:>> ', data);
  const datas = `/${data}`
  return await sendAPI('getUserAPI', 'POST', null, datas).then((res) => {
    console.log('resget :>> ', res);
    return res.result.data
  })
})
export const PostUser = createAsyncThunk('authSlice/PostUser', async (data) => {
  // console.log('data adasfds:>> ', data);
  const { userId, ...other } = data;
  const datas = `${userId}/update`
  return await sendAPI('memberRequestUpdate', 'POST', other, datas).then((res) => {
    // console.log('resget :>> ', res);
    return res.result
  })
})

export const checkFriendStatus = createAsyncThunk('authSlice/friendStatus', async (data, thunkAPI) => {
  console.log('res.result :>> ',data)
  return await sendAPI(`checkFriendStatus`, 'POST', null , `/${data}`).then((res) => {
    console.log('res.result :>> ', res);

    return res.result
  }).catch((error) => {
    return error
  })
})
export const createFriendReq = createAsyncThunk('authSlice/createFriend', async (data, thunkAPI) => {
  return await sendAPI('createFriend', 'POST', data).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})
export const createFollow = createAsyncThunk('authSlice/createFollow', async (data, thunkAPI) => {
  return await sendAPI('createFollow', 'POST', data).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})
export const deleteFollow = createAsyncThunk('authSlice/deleteFollow', async (data, thunkAPI) => {
  return await sendAPI('deleteFollow', 'POST', null, `/${data}/delete`).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})
export const cancelFriendStatus = createAsyncThunk('authSlice/cancelFriendStatus', async (data, thunkAPI) => {
  return await sendAPI('friendStatus', 'POST',null, `/${data}/delete`).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})

export const acceptFriendStatus = createAsyncThunk('authSlice/acceptFriendStatus', async (data, thunkAPI) => {
  return await sendAPI('actionFriend', 'POST',null, `/action_done/${data}`).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})

export const rejectFriendStatus = createAsyncThunk('authSlice/rejectFriendStatus', async (data, thunkAPI) => {
  return await sendAPI('actionFriend', 'POST',null, `/action_reject/${data}`).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})

export const unfriend = createAsyncThunk('authSlice/unfriend', async (data, thunkAPI) => {
  return await sendAPI('actionFriend', 'POST',null, `/action_unfriend/${data}`).then((res) => {
    console.log('res.result :>> ', res.result);

    return res.result
  }).catch((error) => {
    return error
  })
})

const authSlice = createSlice({
  name: 'authSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isPendingAction('authSlice/'), state => ({
        ...state,
        isLoading: true,
        error: null,
      }))
      .addMatcher(isFulfilledAction('authSlice/'), (state, action) => {
        let tmp = action.type.split('/')
        return {
          ...state,
          [tmp[1] + '_data']: action.payload,
          isLoading: false,
          error: null,
        }
      })
      .addMatcher(isRejectedAction('authSlice/'), (state, action) => ({
        ...state,
        isLoading: false,
        error: action.payload,
      }))
  }
})
export default authSlice.reducer;
