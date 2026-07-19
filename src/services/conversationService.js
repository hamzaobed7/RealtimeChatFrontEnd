import api from "../api";

const conversationService = {
  async getAll() {
    const { data } = await api.get("/conversations");
    return data;
  },

  async create(userId) {
    const { data } = await api.post("/conversations", {
      users: [userId],
    });

    return data;
  },
};

export default conversationService;
