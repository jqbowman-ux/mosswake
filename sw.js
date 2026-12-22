const base = self.registration.scope
const prefix = 'mosswake:' + base + ':'
const cacheName = prefix + 'v1'
const assets = ['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','favicon.png'].map(file => new URL(file,base).href)
self.addEventListener('install', event => event.waitUntil(
  caches.open(cacheName).then(cache => cache.addAll(assets)).then(() => self.skipWaiting())
))
self.addEventListener('activate', event => event.waitUntil((async () => {
  for (const name of await caches.keys()) {
    if (name.startsWith(prefix) && name !== cacheName) await caches.delete(name)
  }
  await self.clients.claim()
})()))
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return
  const url = new URL(event.request.url)
  url.search = ''
  const key = url.href === base ? assets[0] : url.href
  if (!assets.includes(key)) return
  event.respondWith((async () => {
    const cache = await caches.open(cacheName)
    try {
      const response = await fetch(event.request)
      if (response.ok && !response.redirected) await cache.put(key,response.clone()).catch(() => {})
      return response
    } catch (error) {
      return (await cache.match(key)) || Response.error()
    }
  })())
})
