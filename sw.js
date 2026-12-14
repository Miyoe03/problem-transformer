// 공부루 서비스워커 (알림 표시용). 이 파일을 HTML과 같은 폴더에 올려 주세요. (v2: 대화 알림 문구)
var SERVER = 'https://studyroo.gwonu0309.workers.dev';
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// 서버가 보내는 푸시는 내용이 없어요. 어떤 알림인지는 서버에 물어봐요 (기기 주소의 해시만 보내요)
async function kindOf() {
  try {
    var sub = await self.registration.pushManager.getSubscription();
    if (!sub) return '';
    var d = new TextEncoder().encode(sub.endpoint);
    var h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', d))).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    var r = await fetch(SERVER + '/notice?h=' + h);
    var j = await r.json();
    return j.kind || '';
  } catch (e) { return ''; }
}
self.addEventListener('push', function (e) {
  e.waitUntil(kindOf().then(function (kind) {
    if (kind === 'chat') {
      return self.registration.showNotification('공부루 💬', { body: '친구에게 새 메시지가 왔어요! 눌러서 확인해 봐요', icon: 'icon-192.png', tag: 'chat' });
    }
    if (kind === 'job') {
      return self.registration.showNotification('공부루', { body: '공부루가 다 만들었어요! 눌러서 확인해 봐요 🦘', icon: 'icon-192.png', tag: 'job' });
    }
    return self.registration.showNotification('공부루', { body: '공부루에 새 소식이 있어요 🦘', icon: 'icon-192.png' });
  }));
});
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    if (self.clients.openWindow) return self.clients.openWindow('./');
  }));
});
