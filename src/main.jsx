import React, { Suspense } from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux';
import { store, persist } from './store/store';
import { PersistGate } from 'redux-persist/integration/react';
import RouteController from './router';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(

  <React.StrictMode >
    <Suspense fallback={''}>
    <Provider store={store}>
      <PersistGate persistor={persist}>
        <RouteController />
      </PersistGate>
    </Provider>
    </Suspense>
  </React.StrictMode>,
)
