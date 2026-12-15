/* Cockroach Smash: keeps the game available offline. Change the version to force a refresh. */
var CACHE = 'cockroach-smash-v12';
var FILES = ['./index.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './videos/queen-arrives.mp4', './videos/kitchen-cleared.mp4',
  './videos/trophy-silver.mp4', './videos/trophy-gold.mp4', './videos/trophy-diamond.mp4', './videos/perfect-parade.mp4', './videos/sticker-book.mp4'];

self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
/* Online: fetch the newest copy and save it. Offline: use the saved copy. */
self.addEventListener('fetch', function(e){
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (/\/videos\//.test(e.request.url)) return e.respondWith(video(e.request));
  e.respondWith(fetch(e.request).then(function(res){
    if (res && res.status === 200){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(e.request, copy); }); }
    return res;
  }).catch(function(){
    return caches.match(e.request, { ignoreSearch: true }).then(function(hit){ return hit || caches.match('./index.html'); });
  }));
});
/* Reward clips: saved copy first. Phones ask for videos in pieces (Range), so answer with just that piece. */
function video(req){
  return caches.match(req, { ignoreSearch: true }).then(function(hit){
    return hit || fetch(req.url).then(function(res){
      if (res && res.status === 200){ var copy = res.clone(); caches.open(CACHE).then(function(c){ c.put(req.url, copy); }); }
      return res;
    });
  }).then(function(res){
    var range = req.headers.get('range');
    if (!range || !res || res.status !== 200) return res;
    return res.arrayBuffer().then(function(buf){
      var m = /bytes=(\d*)-(\d*)/.exec(range) || [], size = buf.byteLength;
      var start = m[1] ? +m[1] : m[2] ? size - +m[2] : 0, end = m[1] && m[2] ? Math.min(+m[2], size - 1) : size - 1;
      return new Response(buf.slice(start, end + 1), { status: 206, headers: {
        'Content-Type': 'video/mp4', 'Content-Range': 'bytes ' + start + '-' + end + '/' + size, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
    });
  });
}
