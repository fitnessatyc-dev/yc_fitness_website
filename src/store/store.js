import { configureStore,combineReducers } from "@reduxjs/toolkit";
import { persistReducer,persistStore } from "redux-persist";
import thunk from "redux-thunk";
import storage from "redux-persist/lib/storage";

import rocketSlice from "./rocket/rocketSlice";
import authSlice from "./auth/authSlice";
import otherSlice from "./other/otherSlice";

const reducers = combineReducers({
  other:otherSlice,
  auth: authSlice,
}) 

  const persistConfig = {
    key: 'root',
    devTools: 'dev',
    storage: storage,
}
const persistedReducer = persistReducer(persistConfig,reducers)

const rootStore = configureStore({
  reducer: persistedReducer,
  middleware: [thunk],
});
export const store = rootStore
export const persist = persistStore(rootStore)