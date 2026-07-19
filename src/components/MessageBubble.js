import { Box, Typography } from "@mui/material";

export default function MessageBubble({ message, currentUser }) {
  const mine = message.sender.id === currentUser.id;

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: mine ? "flex-end" : "flex-start",
        width: "100%",
      }}
    >
      <Box
        sx={{
          maxWidth: "65%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
       
        <Box
          sx={{
            bgcolor: mine ? "#007fff" : "#ffffff",
            color: mine ? "#ffffff" : "#1a2035",
            p: "10px 16px",
            borderRadius: mine ? "25px 25px 0px 25px" : "25px 25px 25px 0px",
            boxShadow: "0px 1px 2px rgba(0, 0, 0, 0.05)",
          }}
        >
          <Typography variant="body2" sx={{ wordBreak: "break-word", lineHeight: 1.5,fontSize:"40px" }}>
            {message.message}
          </Typography>
        </Box>

        
        <Box sx={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start", mt: 0.5, px: 0.5, gap: 1 }}>
          {!mine && (
            <Typography variant="caption" sx={{ color: "#000000", fontSize: "10px", fontWeight: 500 }}>
              {message.sender.name}
            </Typography>
          )}
          <Typography variant="caption" sx={{ color: "#000000", fontSize: "10px" }}>
           {message.created_at}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}