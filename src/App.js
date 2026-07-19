// import { useEffect, useState } from "react";
// import NotificationBell from "./components/NotificationBell";
// import NotificationList from "./components/NotificationList";
// import { initFirebase, listenNotification } from "./firebase";
import AuthProvider from "./context/authContext";
import ChatProvider from "./context/ChatContext";
import ChatPage from "./pages/ChatPage";
import AppRoutes from "./routers/AppRoutes";
import "./index.css"

function App() {
  // const [count, setCount] = useState(0);

  // useEffect(() => {
  //   initFirebase();

  //   listenNotification((payload) => {
  //     console.log(payload);

  //     new Notification(
  //       payload.notification.title,

  //       {
  //         body: payload.notification.body,
  //       },
  //     );

  //     setCount((c) => c + 1);
  //   });
  // }, []);
  // <div style={{ padding: 30 }}>
  //   <NotificationBell count={count} />
  //   <hr />
  //   <NotificationList />
  // </div>
  return (
    <AuthProvider>
      <ChatProvider>
        <AppRoutes />
      </ChatProvider>
    </AuthProvider>
  );
}

export default App;
