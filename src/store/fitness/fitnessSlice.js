import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { sendAPI } from '../api-central';
import { isPendingAction, isFulfilledAction, isRejectedAction } from '../typehandle.action'
const initialState = {
};


export const checkDailyWater = createAsyncThunk('fitnessSlice/checkDailyWater', async (data) => {
  return await sendAPI('daliyWaterCheck', 'POST', data).then((res) => {
    return res.result
  })
})
// addWaterCheck
export const addWaterChecks = createAsyncThunk('fitnessSlice/addWaterCheck', async (data) => {
  return await sendAPI('addWaterCheck', 'POST', data).then((res) => {
    return res.result
  })
})
export const getMealInformation = createAsyncThunk('fitnessSlice/mealInformation', async (data) => {
  return await sendAPI('mealInformation', 'POST', data).then((res) => {
    return res.result
  })
})
export const setCreatePersonalMeal = createAsyncThunk('fitnessSlice/createPersonalMeal', async (data) => {
  const { partner_id, ...props } = data
  return await sendAPI('createPersonalMeal', 'POST', props, `/${partner_id}/update`).then((res) => {
    return res.result
  })
})
export const getDailyMealInfo = createAsyncThunk('fitnessSlice/dailyMealInfo', async (data) => {
  return await sendAPI('dailyMealInfo', 'POST', data).then((res) => {
    return res.result
  })
})

export const getWeightHistory = createAsyncThunk('fitnessSlice/weightHistory', async (data) => {
  return await sendAPI('weightHistory', 'POST', data).then((res) => {
    return res.result
  })
})


export const getTotalWorkOut = createAsyncThunk('fitnessSlice/TotalWorkOut', async (data) => {
  return await sendAPI('TotalWorkOut', 'POST', data).then((res) => {
    return res.result
  })
})
export const getPersonalWorkOutVideo = createAsyncThunk('fitnessSlice/personalWorkOutVideo', async (data) => {
  return await sendAPI('personalWorkOutVideo', 'POST', data).then((res) => {
    return res.result
  })
})

const fitnessSlice = createSlice({
  name: 'fitnessSlice',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addMatcher(isPendingAction('fitnessSlice/'), state => ({
        ...state,
        isLoading: true,
        error: null,
      }))
      .addMatcher(isFulfilledAction('fitnessSlice/'), (state, action) => {
        let tmp = action.type.split('/')
        return {
          ...state,
          [tmp[1] + '_data']: action.payload,
          isLoading: false,
          error: null,
        }
      })
      .addMatcher(isRejectedAction('fitnessSlice/'), (state, action) => ({
        ...state,
        isLoading: false,
        error: action.payload,
      }))
  }
})
export default fitnessSlice.reducer;
