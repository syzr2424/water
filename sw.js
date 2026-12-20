self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{const d=e.data?e.data.json():{title:'ماء القرية',body:''};e.waitUntil(self.registration.showNotification(d.title,{body:d.body,icon:d.icon}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('./'))});
