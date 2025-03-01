import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'
const initialState = {
  // user: [],
  // status: 'idle',
  // error: null,
  // reserved: [],
  memberPlanType_data: { status: 'idle' },
  PostMemberPlan_data: {}
};

export const memberPlanType = createAsyncThunk('memberPlanSlice/memberPlanType', async (data, thunkAPI) => {
  return await sendAPI('memberPlanTypeAPI', 'POST', data).then((res) => {
    console.log('res from slice:>> ', res);
    return res.result.data.results
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})
export const memberPlanDuration = createAsyncThunk('memberPlanSlice/memberPlanDuration', async (data, thunkAPI) => {
  return await sendAPI('memberPlanDuration', 'POST', data).then((res) => {
    console.log('res from slice:>> ', res);
    return res.result.data.results
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})

export const PostMemberPlan = createAsyncThunk('memberPlanSlice/PostMemberPlan', async (data, thunkAPI) => {
  const final = { ...thunkAPI.getState().memberPlan.PostMemberPlan_data, ...data }
  return final
})
export const DietTypeList = createAsyncThunk('memberPlanSlice/DietTypeList', async (data, thunkAPI) => {
  return await sendAPI('DietTypeList', 'POST', data).then((res) => {
    console.log('res from slice:>> ', res);
    return res.result.data.results
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})
export const BadHabitTypeList = createAsyncThunk('memberPlanSlice/BadHabitTypeList', async (data, thunkAPI) => {
  return await sendAPI('BadHabitList', 'POST', data).then((res) => {
    return res.result.data.results
  }).catch((error) => {
    return error
  })
})
export const BankInformationList = createAsyncThunk('memberPlanSlice/BankInformationList', async (data, thunkAPI) => {
  return await sendAPI('BankInformationList', 'POST', data).then((res) => {
    return res.result.data.results
  }).catch((error) => {
    return error
  })
})
export const memeberPlanClientUpdate = createAsyncThunk('memberPlanSlice/memeberPlanClientUpdate', async (data, thunkAPI) => {
  const { user, ...datas } = data;
  // const api = `${user}`
  console.log('memeberPlanClientUpdateuser', user)
  return await sendAPI(`memberRequestUpdate`, 'POST', datas, `${user}/update`).then((res) => {
    console.log('memeberPlanClientUpdateuserres', res)
    return res.result
  }).catch((error) => {
    return error
  })
})

export const memberPaymentCreate = createAsyncThunk('memberPlanSlice/memberPaymentCreate', async (data, thunkAPI) => {
  // const { user, ...datas } = data;
  // const api = `${user}`
  // console.log('memeberPlanClientUpdateuser', user)
  return await sendAPI(`memberPaymentCreate`, 'POST', data).then((res) => {
    console.log('memberPaymentCreate', res)
    return res.result
  }).catch((error) => {
    return error
  })
})

export const fetchTrainerProfile = createAsyncThunk('memberPlanSlice/fetchTrainerProfile', async (data, thunkAPI) => {
  return await sendAPI('fetchTrainerProfile', 'POST', data).then((res) => {
    console.log('res from slice:>> ', res);
    return res.result.data.results
  }).catch((error) => {
    console.log('error :>> ', error);
    return error
  })
})


export const trainerRequestUpdate = createAsyncThunk('memberPlanSlice/trainerRequestUpdate', async (data, thunkAPI) => {
  // const { user, ...datas } = data;
  // const api = `${user}`
  // console.log('memeberPlanClientUpdateuser', user)
  return await sendAPI(`trainerRequestUpdate`, 'POST', data).then((res) => {
    console.log('trainerRequestUpdate', res)
    return res.result
  }).catch((error) => {
    return error
  })
})

const memberPlanSlice = createSlice({
  name: 'memberPlanSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isPendingAction('memberPlanSlice/'), state => ({
        ...state,
        isLoading: true,
        error: null,
      }))
      .addMatcher(isFulfilledAction('memberPlanSlice/'), (state, action) => {
        let tmp = action.type.split('/')
        return {
          ...state,
          [tmp[1] + '_data']: action.payload,
          isLoading: false,
          error: null,
        }
      })
      .addMatcher(isRejectedAction('memberPlanSlice/'), (state, action) => ({
        ...state,
        isLoading: false,
        error: action.payload,
      }))
  }
})
export default memberPlanSlice.reducer;