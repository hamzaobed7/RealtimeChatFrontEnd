import { Routes, Route, Navigate } from "react-router-dom";
import Login from "../pages/Login";

import ChatPage from "../pages/ChatPage";
import ProtectedRoute from "./ProtectedRoute";
import Signup from './../pages/SignUp';
import ChatWindow from "../components/ChatWindow";

export default function AppRoutes() {
  return (
    <Routes>
     
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<ChatPage />} />
        <Route path='/chatwindow/:id' element={<ChatWindow/>} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
