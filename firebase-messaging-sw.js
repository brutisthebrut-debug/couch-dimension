/* Couch Dimension push service worker (v2 phase 6).
   Handles background push messages from Firebase Cloud Messaging and
   shows them as notifications. The config is the same public client
   config as index.html; the data is just movie ratings and reactions.
   The VAPID key lives in index.html (FCM_VAPID_KEY); until Daniel pastes
   it in from the Firebase console, no token is registered and this
   worker has nothing to deliver. */
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js");
firebase.initializeApp({
  apiKey: "AIzaSyDaUhIPlI_If6oIxcvkTZ-9ZVT2uGgnZSk",
  authDomain: "couch-dimension.firebaseapp.com",
  projectId: "couch-dimension",
  storageBucket: "couch-dimension.firebasestorage.app",
  messagingSenderId: "1019381427904",
  appId: "1:1019381427904:web:120af4b5ccdd5a06118725"
});
var messaging = firebase.messaging();
messaging.onBackgroundMessage(function(payload){
  var title = (payload.notification && payload.notification.title) || "Couch Dimension";
  var body = (payload.notification && payload.notification.body) || "";
  self.registration.showNotification(title, { body: body });
});
