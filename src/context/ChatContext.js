import { createContext, useState } from "react";
import conversationService from "../services/conversationService";
import messageService from "../services/messageService";
import echo from "../Echo";
import { useEffect } from "react";
import api from "../api";

export const ChatContext = createContext();

export default function ChatProvider({ children }) {
  const [activeChat, setActiveChat] = useState(() => localStorage.getItem("activeChat"));
  const [conversations, setConversations] = useState([]);
  const [Conversation, setConversation] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const changeActiveChat = (id) => {
    if (id) {
      localStorage.setItem("activeChat", id);
      setActiveChat(id);
    } else {
      localStorage.removeItem("activeChat");
      setActiveChat(null);
      setConversation(null); 
    }
  };

  const fetchConversations = async () => {
    try {
      setLoading(true);
      const data = await conversationService.getAll();
      setConversations(data.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchCurrntConversation = async (id) => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await api.get(`/conversations/${id}`);
      setConversation(data.data);
    } finally {
      setLoading(false);
    }
  };

  const fetchMessages = async (id) => {
    if (!id) return;
    try {
      setLoading(true);
      const data = await messageService.getMessages(id);
      setMessages(data.data);
    } finally {
      setLoading(false);
    }
  };

  const appendMessage = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  const sendMessage = async (body) => {
    try {
      const response = await messageService.send(activeChat, body);
      appendMessage(response.data);
    } catch (error) {
      console.error("Failed to send message:", error);
    }
  };

  useEffect(() => {
    if (!activeChat) return;
    const channel = echo.private(`conversation.${activeChat}`);
    channel.listen(".MessageSent", (e) => {
      setMessages((prev) => {
        if (prev.some((msg) => msg.id === e.message.id)) {
          return prev;
        }
        return [...prev, e.message];
      });
    });
    channel.listen(".MessagesRead", (e) => {
    });

    return () => {
      echo.leave(`conversation.${activeChat}`);
    };
  }, [activeChat]);

  useEffect(() => {
    const channel = echo.join("chat");
    channel
      .here((users) => {
        setOnlineUsers(users);
      })
      .joining((user) => {
        setOnlineUsers((prev) => [...prev, user]);
      })
      .leaving((user) => {
        setOnlineUsers((prev) => prev.filter((u) => u.id !== user.id));
      });

    return () => {
      echo.leave("chat");
    };
  }, []);
  return (
    <ChatContext.Provider
      value={{
        conversations,
        messages,
        fetchCurrntConversation,
        Conversation,
        onlineUsers,
        fetchMessages,
        loading,
        fetchConversations,
        sendMessage,
        activeChat,       
        changeActiveChat,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}
