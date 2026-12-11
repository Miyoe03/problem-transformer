// 공부루 서비스워커 (알림 표시용). 이 파일을 HTML과 같은 폴더에 올려 주세요.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
// 서버가 "다 됐어요" 푸시를 보내면 알림을 띄움 (내용 없는 푸시)
self.addEventListener('push', function (e) {
  e.waitUntil(self.registration.showNotification('공부루', {
    body: '공부루가 다 만들었어요! 눌러서 확인해 봐요 🦘',
    icon: 'icon-192.png',
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./');
  }));
});
