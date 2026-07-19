import { Box } from "@mui/material";
import useChat from "../Hooks/useChat";
import useAuth from "../Hooks/useAuth";
import MessageBubble from "./MessageBubble";
import { useEffect, useRef } from "react";

export default function MessageList() {
  const { messages } = useChat();
  const { currentUser } = useAuth();

  //auto scrolling
  const messagesEndRef = useRef(null);
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);


  return (
    <Box
      sx={{
        flex: 1,
        overflowY: "auto",
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 1.5,
      
      }}
    >
      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} currentUser={currentUser} />
      ))}
      <Box ref={messagesEndRef} />
    </Box>
  );
}
