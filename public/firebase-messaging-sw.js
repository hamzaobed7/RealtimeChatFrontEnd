importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.13.2/firebase-messaging-compat.js");

//from firebase site
firebase.initializeApp({
  apiKey: "AIzaSyBIH3AfYthGZ86bhzHd29T9iGlw15la5dU",
  authDomain: "newtestnotification-8451e.firebaseapp.com",
  projectId: "newtestnotification-8451e",
  storageBucket: "newtestnotification-8451e.firebasestorage.app",
  messagingSenderId: "344279648004",
  appId: "1:344279648004:web:255f21ae43877f48a33251",
});


const messaging = firebase.messaging();
//chat gpt learn
messaging.onBackgroundMessage((payload) => {
  self.registration.showNotification(payload.notification.title, {
    body: payload.notification.body,
    icon: "/logo192.png",
  });
});