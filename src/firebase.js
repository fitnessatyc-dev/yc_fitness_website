import { initializeApp } from 'firebase/app';
import { getMessaging, getToken, onMessage } from "firebase/messaging";
const firebaseConfig = {
    apiKey: "AIzaSyDQgF8cAaAM48AYtqw59JPTjzuBVGsneSg",
    authDomain: "yc-fitness.firebaseapp.com",
    projectId: "yc-fitness",
    storageBucket: "yc-fitness.appspot.com",
    messagingSenderId: "106812732892",
    appId: "1:106812732892:web:cc5e908f2c660fb307cb19"
};

const firebaseApp = initializeApp(firebaseConfig);
const messaging = getMessaging(firebaseApp);

export const getTokenFun = (setTokenFound) => {
    return getToken(messaging, {vapidKey: 'BArImOTNkc7nw-d8jUy7K5BKQFAW49gPG1Rw8BozFCXqbl9_T_a6f1PUZ6QDgdxnruCbbqz1KbpAB5UhNm2lDJE'}).then((currentToken) => {
      if (currentToken) {
        // console.log('current token for client: ', currentToken);
        sessionStorage.setItem("yc-firebase-token", currentToken)
        setTokenFound(true);
        // Track the token -> client mapping, by sending to backend server
        // show on the UI that permission is secured
      } else {
        console.log('No registration token available. Request permission to generate one.');
        setTokenFound(false);
        // shows on the UI that permission is required 
      }
    }).catch((err) => {
      console.log('An error occurred while retrieving token. ', err);
      // catch error while creating client token
    });
  }

  // export const onMessageListener = () =>
  //   new Promise((resolve) => {
  //     onMessage(messaging, (payload) => {
  //       console.log(payload)
  //       resolve(payload);
  //     });
  // });

  export const onMessageListener = (callback) => {
    onMessage(messaging, (payload) => {
      console.log('Message received. ', payload);
      callback(payload);
    });
  };