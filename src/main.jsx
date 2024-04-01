import React, { Suspense } from 'react'
import { initializeApp } from 'firebase/app';
// import { MessagePayload, deleteToken, getMessaging, getToken, onMessage } from 'firebase/messaging';
import { firebaseConfig, vapidKey } from '../config';
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux';
import { store, persist } from './store/store';
import { PersistGate } from 'redux-persist/integration/react';
import RouteController from './router';
import 'bootstrap/dist/css/bootstrap.min.css';
import "react-responsive-carousel/lib/styles/carousel.min.css";
import './index.css'
// const theme = createTheme({
//   palette: {
//     primary: '#D4AF37',
//     secondary: purple,
//   },
// });
// initializeApp(firebaseConfig);

ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode >
    {/* <ThemeProvider theme={theme}> */}
    <Suspense fallback={''}>
      <Provider store={store}>
        <PersistGate persistor={persist}>
          <RouteController />
        </PersistGate>
      </Provider>
    </Suspense>
    {/* </ThemeProvider> */}
  </React.StrictMode>,
)
