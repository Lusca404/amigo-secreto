/* Amigo Secreto da Família — recebe as notificações com o site fechado */
importScripts('config.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js',
              'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
// ao tocar na notificação: abre (ou traz para frente) o site na aba certa
self.addEventListener('notificationclick', ev => {
  const link = (ev.notification.data && ev.notification.data.FCM_MSG && ev.notification.data.FCM_MSG.fcmOptions && ev.notification.data.FCM_MSG.fcmOptions.link)
    || (ev.notification.data && ev.notification.data.FCM_MSG && ev.notification.data.FCM_MSG.data && ev.notification.data.FCM_MSG.data.link)
    || (ev.notification.data && ev.notification.data.link) || './';
  ev.notification.close();
  ev.stopImmediatePropagation();
  ev.waitUntil((async () => {
    const all = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of all){ if (c.url.includes('/amigo-secreto/')){ await c.focus(); try { await c.navigate(link); } catch {} return; } }
    await clients.openWindow(link);
  })());
});

// depois do clique acima (ele vem primeiro de propósito, para não abrir duas janelas)
firebase.initializeApp(self.AMIGO_SECRETO_CONFIG.FIREBASE);
firebase.messaging(); // mostra sozinho as notificações que chegam com o site fechado
