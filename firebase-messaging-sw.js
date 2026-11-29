// Service worker das notificações push (FCM). Fica na mesma pasta do cliente.html.
// Os valores abaixo são os mesmos do firebase-config.js (são públicos por natureza).
// Se um dia trocar de projeto Firebase, atualize aqui também.
importScripts(
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js",
  "https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js"
);
firebase.initializeApp({
  apiKey: "AIzaSyCwkCTIt_hDnmJo4JNfKaPxt42pZ_s2poI",
  authDomain: "kellen-cortadores.firebaseapp.com",
  projectId: "kellen-cortadores",
  storageBucket: "kellen-cortadores.firebasestorage.app",
  messagingSenderId: "648794766102",
  appId: "1:648794766102:web:8b8ea8919a37e22dbdae37"
});
// Com a mensagem do tipo "notification", o próprio SDK mostra o aviso em segundo plano
// e abre o link ao tocar.
firebase.messaging();

// Aviso mostrado pela página aberta (cliente.html) leva o link em data.linkPush.
self.addEventListener("notificationclick", (e) => {
  const link = e.notification && e.notification.data && e.notification.data.linkPush;
  if (!link) return;
  e.notification.close();
  e.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((ws) => {
      for (const w of ws) {
        if (w.url.split("#")[0] === link.split("#")[0] && "focus" in w) return w.focus();
      }
      return clients.openWindow(link);
    })
  );
});
