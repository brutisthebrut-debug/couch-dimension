/* Couch Dimension push service worker (v2 phase 6, tap handling phase 16).
   Handles background push messages from Firebase Cloud Messaging and
   shows them as notifications; tapping one focuses the open site or
   opens it. The config is the same public client config as index.html;
   the data is just movie ratings and reactions. The VAPID key lives in
   index.html (FCM_VAPID_KEY); until Daniel pastes it in from the
   Firebase console, no token is registered and this worker has nothing
   to deliver. The sender (functions/index.js) is written but not
   deployed yet, so no background message can arrive until the deploy. */
/* v2 phase 55: faster everywhere. The worker also caches bonus
   search results for 24 hours (Eff 10) and serves Wikimedia posters
   from an offline cache first (Eff 14), and it answers CD_SKIP_WAITING
   so a one-tap refresh can replace a stale worker (Eff 24). The push
   sender stays untouched. */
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
  var scope = self.registration.scope;
  var rawTarget = event.notification.data && event.notification.data.url;
  var target = scope;
  try {
    var parsedTarget = (typeof rawTarget === "string" && !/[\s\u0000-\u001f\u007f]/.test(rawTarget)) ? new URL(rawTarget) : null;
    if(parsedTarget && parsedTarget.href.indexOf(scope) === 0) target = parsedTarget.href;
  } catch(e){}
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
  /* ---------- v2 phase 55: stale service worker refresh (Eff 24) ----------
     The page posts CD_SKIP_WAITING when the user taps Refresh on the
     update bar. skipWaiting lets the waiting worker activate at once
     instead of waiting for every tab to close, which is how an open
     tab kept running pre-fix code after the Dec 6 push. */
  if(d.type === "CD_SKIP_WAITING"){ try { self.skipWaiting(); } catch(e){} return; }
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
/* ---------- v2 phase 55: faster everywhere (Eff 10, Eff 14) ----------
   Eff 10: bonus search results are cached for 24 hours. The search,
   entities, and genre-label calls all go to the Wikidata API, so the
   worker answers a repeat search for the same title from the cache
   instead of the network. Freshness is judged from the cached
   response's Date header: under 24 hours old it is served, older
   than that it is refetched, and a failed refetch still serves the
   stale copy rather than an error. The cache holds search responses
   only, never film data, never a check-in, never a photo.
   Eff 14: posters load from the offline cache before the network.
   Any image from the two Wikimedia poster hosts is served from a
   poster cache first and stored there on first fetch, so the
   check-in sheet poster, the Diary thumbs, and the film page hero
   all appear instantly on a repeat view. Posters do not change; the cache is versioned by
   build stamp (Phase 82) and activate deletes older stamps. Tonight's
   poster still goes through the date-aware tonight cache above,
   because that branch is checked first. */
/* Phase 82: caches versioned by build stamp; activate
   deletes older cd caches, tonight date cache kept. */
var CD_BUILD = "p147";
var CD_SEARCH_CACHE = "cd-search-" + CD_BUILD;
var CD_SEARCH_TTL_MS = 24 * 60 * 60 * 1000;
var CD_POSTER_CACHE = "cd-posters-" + CD_BUILD;
function cdSearchCacheable(url){ return url.indexOf("https://www.wikidata.org/w/api.php") === 0; }
function cdSearchFresh(res){
  try {
    var d = res.headers && res.headers.get && res.headers.get("date");
    if(!d) return false;
    var t = Date.parse(d);
    if(isNaN(t)) return false;
    return (Date.now() - t) < CD_SEARCH_TTL_MS;
  } catch(e){ return false; }
}
function cdCachePut(event, cache, req, res){
  try {
    var put = cache.put(req, res.clone());
    if(put && put.catch) put = put.catch(function(){});
    if(event && event.waitUntil) event.waitUntil(put);
  } catch(e){}
}
function cdSearchFetch(req, event){
  return caches.open(CD_SEARCH_CACHE).then(function(cache){
    return cache.match(req).then(function(hit){
      if(hit && cdSearchFresh(hit)) return hit;
      return fetch(req).then(function(res){
        if(res && res.ok) cdCachePut(event, cache, req, res);
        return res;
      }).catch(function(){
        if(hit) return hit;
        throw new Error("bonus search fetch failed");
      });
    });
  });
}
function cdPosterCacheable(url){
  return url.indexOf("https://upload.wikimedia.org/") === 0 || url.indexOf("https://thumb.wikimedia.org/") === 0;
}
function cdPosterFetch(req, event){
  return caches.open(CD_POSTER_CACHE).then(function(cache){
    return cache.match(req).then(function(hit){
      if(hit) return hit;
      return fetch(req).then(function(res){
        if(res && (res.ok || res.type === "opaque")) cdCachePut(event, cache, req, res);
        return res;
      });
    });
  });
}
self.addEventListener("fetch", function(event){
  if(!event.request || event.request.method !== "GET") return;
  if(cdTonightUrls.indexOf(event.request.url) === -1){
    if(cdSearchCacheable(event.request.url)){ event.respondWith(cdSearchFetch(event.request, event)); return; }
    if(cdPosterCacheable(event.request.url)){ event.respondWith(cdPosterFetch(event.request, event)); return; }
    return;
  }
  if(cdTonightDate !== cdTodayStr()) return;
  event.respondWith(caches.open(cdTonightCacheName(cdTonightDate)).then(function(cache){
    return cache.match(event.request).then(function(hit){
      if(hit) return hit;
      return fetch(event.request).then(function(res){
        if(res && (res.ok || res.type === "opaque")) cdCachePut(event, cache, event.request, res);
        return res;
      });
    });
  }));
});
self.addEventListener("activate", function(event){
  event.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.map(function(k){
      if(k.indexOf("cd-") === 0 && k !== cdTonightCacheName(cdTodayStr()) && k !== CD_SEARCH_CACHE && k !== CD_POSTER_CACHE) return caches.delete(k);
    }));
  }));
});

