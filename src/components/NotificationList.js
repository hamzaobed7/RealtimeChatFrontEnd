import { useEffect, useState } from "react";
import api from "../api";

export default function NotificationList(){
    const [notifications,setNotifications]=useState([]);
    const loadNotifications=async()=>{
        const res=await api.get("/notifications/1");
        setNotifications(res.data);
    };

    useEffect(()=>{
        loadNotifications();
    },[]);

    async function read(id){
        await api.post(`/notification/read/${id}`);
        loadNotifications();
    }

    return(

        <div>

            {notifications.map(item=>(

                <div
                    key={item.id}
                    style={{
                        border:"1px solid #ddd",
                        padding:10,
                        marginBottom:10,
                        background:item.is_read ? "#fff" : "#dff0ff"
                    }}
                >

                    <h4>{item.title}</h4>

                    <p>{item.body}</p>

                    <button onClick={()=>read(item.id)}>

                        Mark Read

                    </button>

                </div>

            ))}

        </div>

    );

}