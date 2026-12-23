// 이전 설치본이 새 주소로 이동할 수 있게 차곡 캐시와 이전 등록만 정리한다.
self.addEventListener('install', (event) => event.waitUntil(self.skipWaiting()))
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      if (new URL(self.registration.scope).pathname !== '/chagok/') return
      for (const name of await caches.keys())
        if (name.startsWith('chagok-pages-')) await caches.delete(name)
      await self.registration.unregister()
    })(),
  ),
)
