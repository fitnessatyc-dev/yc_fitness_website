import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'

const initialState ={
  BankInfo_data:{status:'idle'},
  theme_data:{status:'idle'}

}

export const BankInfo = createAsyncThunk('otherSlice/BankInfo',async()=>{
  return await sendAPI('bankInfoAPI','POST').then((res)=>{
    console.log('res from slice:>> ', res);
    return res.result
  }).catch((error)=>{
    console.log('error :>> ', error);
    return  error
  })
})
export const ChangeTheme = createAsyncThunk('otherSlice/theme',async(data)=>{
  console.log('data :>> ', data);
  return data;
})

export const StaticData = createAsyncThunk('otherSlice/staticData',async(data)=>{
  return await sendAPI('staticData','POST',data).then((res)=>{
    return res.result
  })})

const otherSlice =createSlice({
  name:'otherSlice',
  initialState,
  reducers:{},
  extraReducers:(builder)=>{
    builder
    .addMatcher(isPendingAction('otherSlice/'), state => ({
      ...state,
      isLoading: true,
      error: null,
    }))
    .addMatcher(isFulfilledAction('otherSlice/'), (state, action) => {
      let tmp = action.type.split('/')
      return {
        ...state,
        [tmp[1] + '_data']: action.payload,
        isLoading: false,
        error: null,
      }
    })
    .addMatcher(isRejectedAction('otherSlice/'), (state, action) => ({
      ...state,
      isLoading: false,
      error: action.payload,
    }))
  }
})
export default otherSlice.reducer;
