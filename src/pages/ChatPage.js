import { Box, Paper } from "@mui/material";
import ConversationList from "../components/ConversationList";
import ChatWindow from "../components/ChatWindow";

export default function ChatPage() {
  return (
    <Box sx={{ display: "flex", height: "100vh", bgcolor: "#f5f7fb" }}>
      <Paper
        elevation={1}
        sx={{
          width: 340,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          borderRadius: 0,
          borderRight: "1px solid #e0e0e0",
          zIndex: 10,
        }}
      >
        <ConversationList />
      </Paper>

      <Box sx={{ flex: 1, display: "flex", flexDirection: "column", height: "100%" }}>
        <ChatWindow />
      </Box>
    </Box>
  );
}
