// Scripts for firebase and firebase messaging
importScripts("https://www.gstatic.com/firebasejs/8.10.0/firebase-app.js");
importScripts(
  "https://www.gstatic.com/firebasejs/8.10.0/firebase-messaging.js"
);

// Initialize the Firebase app in the service worker
// "Default" Firebase configuration (prevents errors)
const defaultConfig = {
  apiKey: true,
  projectId: true,
  messagingSenderId: true,
  appId: true,
};
const firebaseConfig = {
    apiKey: "AIzaSyDQgF8cAaAM48AYtqw59JPTjzuBVGsneSg",
  authDomain: "yc-fitness.firebaseapp.com",
  projectId: "yc-fitness",
  storageBucket: "yc-fitness.appspot.com",
  messagingSenderId: "106812732892",
  appId: "1:106812732892:web:52db0f9ac79b946107cb19"
};
firebase.initializeApp(firebaseConfig);

// Retrieve firebase messaging
const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const notificationTitle = payload.notification.title;
  const notificationOptions = {
    body: payload.notification.body,
    icon: payload.notification.image,
  };

  self.registration.showNotification(notificationTitle, notificationOptions);
});