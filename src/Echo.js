import Echo from "laravel-echo";
import Pusher from "pusher-js";

window.Pusher = Pusher;
const token = localStorage.getItem("token");
const echo = new Echo({
    broadcaster: "reverb",
    key: "aep3rlhy8atadwsmguh0",
    wsHost: "127.0.0.1",
    wsPort: 8080,
    forceTLS: false,
    enabledTransports: ["ws"],
    authEndpoint: "http://127.0.0.1:8000/api/broadcasting/auth",

    auth: {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    },
});

export default echo;