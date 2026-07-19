import api from "../api";

const authService = {
    async login(data) {
        const response = await api.post("/login", data);
        return response.data;
    },
    async register(data) {
        const response = await api.post("/register", data);
        return response.data;
    },

    async logout() {
        await api.post("/logout");
    },

    async me() {
        const response = await api.get("/user");
        return response.data;
    }

};

export default authService;