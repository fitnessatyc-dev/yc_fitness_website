import React, { Suspense, useEffect, useState } from 'react'
import { initializeApp } from 'firebase/app';
import ReactDOM from 'react-dom/client'
import { Provider, useSelector } from 'react-redux';
import { store, persist } from './store/store';
import { PersistGate } from 'redux-persist/integration/react';
import RouteController from './router';
import 'bootstrap/dist/css/bootstrap.min.css';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "react-toastify/dist/ReactToastify.css";
import './index.css'
import FirebaseToast from './component/firebaseToast';
import { ThemeProvider } from 'styled-components';
import { lightTheme, darkTheme, pinkTheme } from './utils/theme';
import AgoraRTC, { AgoraRTCProvider } from "agora-rtc-react";
const client = AgoraRTC.createClient({ mode: "rtc", codec: "vp8" });

const Root = () => {
  const theme = useSelector((state) => state.theme.current);


  return (
   
      <ThemeProvider theme={theme === 'light' ? lightTheme : theme === 'dark' ? darkTheme  : pinkTheme }>
        <Suspense fallback={''}>
          
            <PersistGate persistor={persist}>
             
              <FirebaseToast />
              <RouteController />
            </PersistGate>
          
        </Suspense>
      </ThemeProvider>
   
  );
};

ReactDOM.createRoot(document.getElementById('root')).render(
  // <React.StrictMode>
    <AgoraRTCProvider client={client}>
     <Provider store={store}>
      <Root />
    </Provider>
    </AgoraRTCProvider>
  //  </React.StrictMode>,
);
