// Scripts for firebase and firebase messaging
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/9.0.0/firebase-messaging-compat.js');

// Initialize the Firebase app in the service worker by passing the generated config
const firebaseConfig = {
    apiKey: "AIzaSyDQgF8cAaAM48AYtqw59JPTjzuBVGsneSg",
    authDomain: "yc-fitness.firebaseapp.com",
    projectId: "yc-fitness",
    storageBucket: "yc-fitness.appspot.com",
    messagingSenderId: "106812732892",
    appId: "1:106812732892:web:cc5e908f2c660fb307cb19"
};

firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage(function(payload) {
  console.log('Received background message ', payload);

  const notificationTitle = payload.notification?.title;
  const notificationOptions = {
    body: payload.notification.body,
  };

  self.registration.showNotification(notificationTitle,
    notificationOptions);
});