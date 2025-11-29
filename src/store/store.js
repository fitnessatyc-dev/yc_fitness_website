import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import thunk from "redux-thunk";
import storage from "redux-persist/lib/storage";

import authSlice from "./auth/authSlice";
import otherSlice from "./other/otherSlice";
import memberplanSlice from "./memberplan/memberplanSlice";
import shopSlice from "./shop/shopSlice"
import fitnessSlice from "./fitness/fitnessSlice";
import socialSlice from "./social/socialSlice";
import chatSlice from "./chat/chatSlice";
import themeSlice from "./theme/themeSlice";
import callSlice from "./call/callSlice";

const reducers = combineReducers({
  other: otherSlice,
  auth: authSlice,
  memberPlan: memberplanSlice,
  shopSlice: shopSlice,
  fitness: fitnessSlice,
  social: socialSlice,
  chat : chatSlice,
  theme : themeSlice,
  call : callSlice,
})

const persistConfig = {
  key: 'root',
  devTools: 'dev',
  storage: storage,
}
const persistedReducer = persistReducer(persistConfig, reducers)

const rootStore = configureStore({
  reducer: persistedReducer,
  middleware: [thunk],
});
export const store = rootStore
export const persist = persistStore(rootStore)