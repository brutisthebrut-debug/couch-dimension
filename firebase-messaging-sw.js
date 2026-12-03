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

/* ---------- v2 phase 33: tonight works offline (Eff 4). ----------
   The push worker above is registered only after the VAPID key is
   set, so offline caching gets its own registration of this same
   file from the page (offlineCacheInit in index.html), which is
   idempotent: a second register call returns the same registration.
   The page posts tonight's poster and still once per load; this
   worker caches them offline-first under a cache named for
   tonight's date, so a flaky wifi night still shows the film. The
   cache key is date-aware on purpose: the fetch handler only serves
   the cache while its date is still today in America/Chicago, and
   activate deletes every cd-tonight-* cache that is not today's, so
   yesterday's film can never be served after midnight. Only the two
   URLs the page posts for tonight are ever cached here; nothing
   else about the page, the diary, or Firebase goes through this
   cache. The page never posts a hidden Mystery Night, so its poster
   never lands in the cache either. */
var CD_TONIGHT_CACHE_PREFIX = "cd-tonight-";
var cdTonightDate = "";
var cdTonightUrls = [];
function cdTonightCacheName(date){ return CD_TONIGHT_CACHE_PREFIX + date; }
function cdTodayStr(){
  try { return new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" }); }
  catch(e){ var d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
}
self.addEventListener("message", function(event){
  var d = event.data || {};
  if(d.type !== "CD_CACHE_TONIGHT" || !d.date || !Array.isArray(d.urls)) return;
  cdTonightDate = d.date;
  cdTonightUrls = d.urls.slice();
  var keep = cdTonightCacheName(d.date);
  event.waitUntil(caches.open(keep).then(function(cache){
    return cache.addAll(d.urls);
  }).then(function(){
    return caches.keys();
  }).then(function(keys){
    return Promise.all(keys.map(function(k){
      if(k.indexOf(CD_TONIGHT_CACHE_PREFIX) === 0 && k !== keep) return caches.delete(k);
    }));
  }).catch(function(){}));
});
self.addEventListener("fetch", function(event){
  if(!event.request || event.request.method !== "GET") return;
  if(cdTonightUrls.indexOf(event.request.url) === -1) return;
  if(cdTonightDate !== cdTodayStr()) return;
  event.respondWith(caches.open(cdTonightCacheName(cdTonightDate)).then(function(cache){
    return cache.match(event.request).then(function(hit){
      if(hit) return hit;
      return fetch(event.request).then(function(res){
        if(res && (res.ok || res.type === "opaque")) cache.put(event.request, res.clone());
        return res;
      });
    });
  }));
});
self.addEventListener("activate", function(event){
  event.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){
      if(k.indexOf(CD_TONIGHT_CACHE_PREFIX) === 0 && k !== cdTonightCacheName(cdTodayStr())) return caches.delete(k);
    }));
  }));
});

