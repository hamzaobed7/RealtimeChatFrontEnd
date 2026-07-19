import { ListItem, ListItemButton, ListItemAvatar, Avatar, ListItemText, Typography, Divider, Badge } from "@mui/material";

export default function ConversationItem({ conversation, selected, onClick }) {
  const otherUser = conversation.user;

  return (
    <>
      <ListItem disablePadding>
        <ListItemButton
          onClick={onClick}
          selected={selected}
          sx={{
            py: 1.5,
            px: 2,
            "&.Mui-selected": {
              bgcolor: "#eef5ff",
              "&:hover": {
                bgcolor: "#e0eeff",
              },
            },
            "&:hover": {
              bgcolor: "#f5f7fb",
            },
          }}
        >
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: selected ? "#007fff" : "#d3c4c4", width: 45, height: 45 }}>{otherUser?.name?.charAt(0).toUpperCase() || "؟"}</Avatar>
          </ListItemAvatar>
          <ListItemText
            primary={
              <Typography variant="subtitle2" sx={{ fontWeight: 600, color: "#fefefe" }}>
                {otherUser ? otherUser.name : "مستخدم مجهول"}
              </Typography>
            }
            secondary={
              <Typography
                variant="body2"
                noWrap
                sx={{
                  color: "#ffffff",
                  fontSize: "0.85rem",
                  mt: 0.5,
                  maxWidth: "180px",
                }}
              >
                {conversation.last_message || "لا توجد رسائل بعد"}
              </Typography>
            }
          />

          <Badge
            sx={{
              background: "rgb(51, 94, 25)",
              width: "30px",
              height: "30px",
              textAlign: "center",
              color: "white",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {conversation.unread_count}
          </Badge>
        </ListItemButton>
      </ListItem>
      <Divider component="li" />
    </>
  );
}
