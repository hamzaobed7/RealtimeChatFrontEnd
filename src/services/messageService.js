import api from "../api";

const messageService = {
  async getMessages(id, page = 1) {
    const { data } = await api.get(`/conversations/${id}/messages?page=${page}`);
    return data;
  },

  async send(conversationId, message) {
    const { data } = await api.post("/messages", {
      conversation_id: conversationId,
      message,
    });

    return data;
  },
};

export default messageService;
