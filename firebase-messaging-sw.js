/* Couch Dimension push service worker (v2 phase 6, tap handling phase 16).
   Handles background push messages from Firebase Cloud Messaging and
   shows them as notifications; tapping one focuses the open site or
   opens it. The config is the same public client config as index.html;
   the data is just movie ratings and reactions. The VAPID key lives in
   index.html (FCM_VAPID_KEY); until Daniel pastes it in from the
   Firebase console, no token is registered and this worker has nothing
   to deliver. The sender (functions/index.js) is written but not
   deployed yet, so no background message can arrive until the deploy. */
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
  var data = (payload.data) || {};
  self.registration.showNotification(title, { body: body, tag: "couch-dimension", data: data });
});
self.addEventListener("notificationclick", function(event){
  event.notification.close();
  var target = (event.notification.data && event.notification.data.url) || self.registration.scope;
  event.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function(list){
    for(var i = 0; i < list.length; i++){
      if(list[i].url.indexOf(self.registration.scope) === 0 && "focus" in list[i]) return list[i].focus();
    }
    return self.clients.openWindow(target);
  }));
});
