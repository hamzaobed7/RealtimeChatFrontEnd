import { Box, Typography, Avatar, AppBar, Toolbar, IconButton, CircularProgress } from "@mui/material";
import useChat from "../Hooks/useChat";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";
import ForumIcon from "@mui/icons-material/Forum";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { useEffect } from "react";
import CallIcon from '@mui/icons-material/Call';
import e from "../photos/kame-house-dragon-3840x2160-25003.jpg"
export default function ChatWindow() {
  const { onlineUsers, Conversation, fetchMessages, fetchCurrntConversation, activeChat, changeActiveChat, loading } = useChat();

  useEffect(() => {
    if (activeChat && activeChat !== "undefined" && activeChat !== "null") {
      fetchMessages(activeChat);
      fetchCurrntConversation(activeChat);
    }

  }, [activeChat]);

  if (!activeChat) {
    return (
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", color: "#909399", gap: 2 }}>
        <ForumIcon sx={{ fontSize: 60, color: "#dcdfe6" }} />
        <Typography variant="body1">Select Conversatotion to Start chat</Typography>
      </Box>
    );
  }

  if (loading || !Conversation || !Conversation.data) {
    return (
      <Box sx={{ flex: 1, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <CircularProgress />
      </Box>
    );
  }

  const otherUser = Conversation.data.user;
  const online = otherUser ? onlineUsers.some((u) => u.id === otherUser.id) : false;

  return (
    <Box sx={{ flex: 1, display: "flex", flexDirection: "column", height: "100%", position: "relative",backgroundImage:`url(${e})`,backgroundSize:'cover' }}>
      <AppBar position="static" color="inherit" elevation={1} sx={{ borderBottom: "1px solid #e0e0e0", bgcolor: "#000000",border:"none" }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Toolbar sx={{ gap: 2 }}>
            <Avatar sx={{ bgcolor: "#007fff" }}>{otherUser?.name?.charAt(0).toUpperCase() || "؟"}</Avatar>
            <Box>
              <Typography variant="subtitle1" sx={{ fontWeight: 600, color: "#ffffff" }}>
                {otherUser?.name || "مستخدم مجهول"}
              </Typography>
              <Typography variant="caption" color="success.main" sx={{color:"white"}} >
                {online ? "🟢 Online" : "⚪ Offline"}
              </Typography>
            </Box>
          </Toolbar>

          <IconButton onClick={() => changeActiveChat(null)}>
            <CallIcon sx={{ fontSize: "40px", margin: "10px", color: "blue", cursor: "pointer" }}/>
            <NavigateNextIcon sx={{ fontSize: "40px", margin: "10px", color: "blue", cursor: "pointer" }} />
          </IconButton>
        </Box>
      </AppBar>
      <MessageList />
      <MessageInput />
    </Box>
  );
}
