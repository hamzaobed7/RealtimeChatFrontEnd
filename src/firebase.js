import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
import api from "./api";

const firebaseConfig = {
  apiKey: "AIzaSyBIH3AfYthGZ86bhzHd29T9iGlw15la5dU",
  authDomain: "newtestnotification-8451e.firebaseapp.com",
  projectId: "newtestnotification-8451e",
  storageBucket: "newtestnotification-8451e.firebasestorage.app",
  messagingSenderId: "344279648004",
  appId: "1:344279648004:web:255f21ae43877f48a33251",
};

const app = initializeApp(firebaseConfig);
export const messaging = getMessaging(app);


export async function initFirebase() {
  const permission = await Notification.requestPermission();

  if (permission !== "granted") return;

  const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js");

  const token = await getToken(messaging, {
    //from firebase
    vapidKey: "BHzdrbPH7KWo8xmn9MFr3l0a5ZPk9U9mRrNpUPHUgFiI-cfUl4DnmCGMj9nSDj1QFEqTUVnOkPdLt7OdVukOon4",
    serviceWorkerRegistration: registration,
  });

  
  await api.post("/save-token", {
    token,
  });
}

export function listenNotification(callback) {
  onMessage(messaging, (payload) => {
    callback(payload);
  });
}
