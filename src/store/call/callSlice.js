import { createSlice } from '@reduxjs/toolkit';

const callSlice = createSlice({
  name: 'call',
  initialState: {
    incoming: null, // { from: 'UserA', channel: 'abc-123' }
    activeCall: null,  // used by caller
    status: "idle", 
    remoteCount: 0,
  },
  reducers: {
    setIncomingCall(state, action) {
      state.incoming = action.payload;
    },
    clearIncomingCall(state) {
      state.incoming = null;
    },
    setActiveCall(state, action) {
      state.activeCall = action.payload;
    },
    clearActiveCall(state) {
      state.activeCall = null;
    },
    setCallStatus: (state, action) => {
      state.status = action.payload; 
    },
    setRemoteCount: (state, action) => {
      state.remoteCount = action.payload;
    },
    clearRemoteCount: (state) => {
      state.remoteCount = 0;
    },
  },
});

export const { setIncomingCall, clearIncomingCall, setActiveCall, clearActiveCall, setCallStatus, setRemoteCount, clearRemoteCount } = callSlice.actions;
export default callSlice.reducer;