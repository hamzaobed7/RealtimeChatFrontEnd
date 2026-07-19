import { useEffect, useRef } from "react";
import { Box, List, Typography, Divider } from "@mui/material";
import useChat from "../Hooks/useChat";
import ConversationItem from "./ConversationItem";

export default function ConversationList() {
  const { conversations, Conversation, fetchConversations, changeActiveChat,fetchCurrntConversation, fetchMessages } = useChat();
  const isFetched = useRef(false);

  useEffect(() => {
    if (!isFetched.current) {
      fetchConversations();
      isFetched.current = true;
    }
  }, [fetchConversations]);

  return (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column",border:"none" }}>
      <Box sx={{ p: 2, pb: 1 ,backgroundColor:'black'}}>
        <Typography variant="h5" sx={{ fontWeight: 1000, color: "#fbfbfb" }}>
         Chats
        </Typography>
      </Box>
      <Divider />

      <List sx={{ flex: 1, overflowY: "auto", p: 0,backgroundColor:"black",color:"white" }}>
        {conversations.map((conversation) => (
          <ConversationItem
            key={conversation.id}
            conversation={conversation}
            selected={Conversation?.id === conversation.id}
            onClick={() => {
              changeActiveChat(conversation.id);
            }}
          />
        ))}
      </List>
    </Box>
  );
}
